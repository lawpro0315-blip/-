import express from 'express';
import path from 'path';
import fs from 'fs';
import nodemailer from 'nodemailer';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.use(express.json());

interface Log {
  id: string;
  type: 'email' | 'sms';
  status: 'sent' | 'simulated' | 'failed';
  timestamp: string;
  recipient: string;
  body: string;
  error?: string;
}

// Path to store logs persistently
const LOGS_FILE = path.join(process.cwd(), 'notification_logs.json');

// Initialize logs from local file or empty array
function getLogs(): Log[] {
  try {
    if (fs.existsSync(LOGS_FILE)) {
      const data = fs.readFileSync(LOGS_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Failed to read logs file, resetting to empty:', err);
  }
  return [];
}

function saveLogs(logs: Log[]) {
  try {
    // Keep maximum 100 logs
    const trimmed = logs.slice(-100);
    fs.writeFileSync(LOGS_FILE, JSON.stringify(trimmed, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to save logs to file:', err);
  }
}

function addLog(news: Omit<Log, 'id' | 'timestamp'>) {
  const current = getLogs();
  const log: Log = {
    ...news,
    id: `log_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
    timestamp: new Date().toISOString(),
  };
  current.push(log);
  saveLogs(current);
}

// ----------------------------------------------------
// Core Config Check
// ----------------------------------------------------
function getConfigs() {
  const smtpConfigured = !!(
    process.env.SMTP_HOST &&
    process.env.SMTP_PORT &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS &&
    process.env.NOTIFICATION_RECEIVER_EMAIL
  );

  const smsConfigured = !!(
    process.env.TWILIO_ACCOUNT_SID &&
    process.env.TWILIO_AUTH_TOKEN &&
    process.env.TWILIO_PHONE_NUMBER &&
    process.env.NOTIFICATION_RECEIVER_PHONE
  );

  return { smtpConfigured, smsConfigured };
}

// ----------------------------------------------------
// Real Notification Sender Function
// ----------------------------------------------------
async function dispatchNotifications(reservation: {
  name: string;
  phone: string;
  area: string;
  date: string;
  time: string;
  details: string;
}) {
  const { smtpConfigured, smsConfigured } = getConfigs();
  const timestampStr = `${reservation.date} ${reservation.time}`;

  // 1. Email Sending
  const emailRecipient = process.env.NOTIFICATION_RECEIVER_EMAIL || '법무법인 율인 수신담당자';
  const emailSubject = `[율인 실시간 예약 알람] ${reservation.name} 고객 신규 상담예약 신청`;
  const emailBody = `
=============================================
[법무법인 율인 부산분사무소 - 웹 실시간 예약신청 알람]
=============================================

■ 신상 및 예약 일시
- 의뢰인명: ${reservation.name}
- 연락처: ${reservation.phone}
- 희망일정: ${timestampStr}
- 상담분야: ${reservation.area}

■ 의뢰 사건 경위 및 사실관계 내용:
---------------------------------------------
${reservation.details || '내용 없음'}
---------------------------------------------

본 메일은 법무법인 율인 실시간 상담예약 디스패치 엔진을 통해 자동으로 전송되었습니다.
`;

  if (smtpConfigured) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: Number(process.env.SMTP_PORT) === 465, // true for 465, false for other ports
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: `"${reservation.name} (율인 예약알람)" <${process.env.SMTP_USER}>`,
        to: process.env.NOTIFICATION_RECEIVER_EMAIL,
        subject: emailSubject,
        text: emailBody,
      });

      addLog({
        type: 'email',
        status: 'sent',
        recipient: emailRecipient,
        body: emailSubject,
      });
    } catch (err: any) {
      console.error('SMTP sending error:', err);
      addLog({
        type: 'email',
        status: 'failed',
        recipient: emailRecipient,
        body: emailSubject,
        error: err.message || String(err),
      });
    }
  } else {
    // Simulation mode
    addLog({
      type: 'email',
      status: 'simulated',
      recipient: `${emailRecipient} (시뮬레이션 가상수신)`,
      body: emailSubject,
    });
  }

  // 2. SMS (Twilio) Sending
  const smsRecipient = process.env.NOTIFICATION_RECEIVER_PHONE || '비서 수신처';
  const smsBody = `[율인 예약신청] ${reservation.name}(${reservation.phone}) / ${reservation.area} / 일정: ${timestampStr} / 내용: ${reservation.details ? reservation.details.substring(0, 45) + '...' : '없음'}`;

  if (smsConfigured) {
    try {
      // Lazy-load twilio to prevent crashes if credentials are bad
      const twilioModule = await import('twilio');
      const Twilio = twilioModule.default;
      const client = Twilio(process.env.TWILIO_ACCOUNT_SID!, process.env.TWILIO_AUTH_TOKEN!);

      await client.messages.create({
        body: smsBody,
        from: process.env.TWILIO_PHONE_NUMBER!,
        to: process.env.NOTIFICATION_RECEIVER_PHONE!,
      });

      addLog({
        type: 'sms',
        status: 'sent',
        recipient: smsRecipient,
        body: smsBody,
      });
    } catch (err: any) {
      console.error('Twilio sending error:', err);
      addLog({
        type: 'sms',
        status: 'failed',
        recipient: smsRecipient,
        body: smsBody,
        error: err.message || String(err),
      });
    }
  } else {
    // Simulation mode
    addLog({
      type: 'sms',
      status: 'simulated',
      recipient: `${smsRecipient} (시뮬레이션 가상수신)`,
      body: smsBody,
    });
  }
}

// ----------------------------------------------------
// API ROUTES
// ----------------------------------------------------

// 1. GET Notifications, status and configurations
app.get('/api/notifications', (req, res) => {
  const { smtpConfigured, smsConfigured } = getConfigs();
  const logs = getLogs();
  
  // Sort logs: newest first
  const sortedLogs = [...logs].reverse();
  
  res.json({
    logs: sortedLogs,
    smtpConfigured,
    smsConfigured,
  });
});

// 2. POST Notify-Reservation (When a client submits booking)
app.post('/api/notify-reservation', async (req, res) => {
  const { name, phone, area, date, time, details } = req.body;
  if (!name || !phone || !area || !date || !time) {
    return res.status(400).json({ error: 'Missing reservation parameters' });
  }

  try {
    await dispatchNotifications({ name, phone, area, date, time, details });
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Internal notifications processing error' });
  }
});

// 3. POST Test-Notification
app.post('/api/test-notification', async (req, res) => {
  try {
    const testReservation = {
      name: '홍길동(알림 테스트)',
      phone: '010-0000-0000',
      area: '종합법률',
      date: new Date().toISOString().split('T')[0],
      time: '12:00',
      details: '본 알람은 실시간 예약 통보 연동 여부를 테스트하기 위해 자동 생성되었습니다. 성공 메시지가 정상 전달되는지 점검바랍니다.',
    };

    await dispatchNotifications(testReservation);
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Test dispatch fail' });
  }
});

// ----------------------------------------------------
// SPA Front-End Client Assets Server Setup / Vite Middleware
// ----------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Yoolin Law Server] Backend is live at http://localhost:${PORT}`);
  });
}

startServer();
