# Notification App (Frontend)

## Setup

1. Create `notification_app_fe/.env.local`

```
ACCESS_TOKEN=your_access_token_here
NAME=Prieethivan S,
EMAIL=ps2527@srmist.edu.in
ROLL_NO=RA2311003011368
ACCESS_CODE=QkbpxH
```

2. Install and run

```
npm install
npm run dev
```

App runs on `http://localhost:3000`.

## Token steps

Use these values when calling the test server:

```
name: Prieethivan S,
email: ps2527@srmist.edu.in
rollNo: RA2311003011368
accessCode: QkbpxH
```

1. Register (one time): `POST http://20.207.122.201/evaluation-service/register`
2. Auth token: `POST http://20.207.122.201/evaluation-service/auth`
3. Copy `access_token` into `ACCESS_TOKEN` in `.env.local`

## Pages

- `/notifications` All notifications with pagination and type filter
- `/priority` Priority Inbox (top N) with type filter
