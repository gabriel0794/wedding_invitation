# Special guest Google Apps Script backend

This backend is intentionally scoped to the **special guest** list in the linked Google Sheet. The current list is in the existing **Sheet1** tab (`gid=0`). The regular guest list can use a separate tab or a separate script later.

## Sheet setup

1. Open the linked spreadsheet.
2. Go to **Extensions → Apps Script**.
3. Replace the default script with [`Code.gs`](./Code.gs), and add [`appsscript.json`](./appsscript.json) through **Project Settings → Show `appsscript.json` manifest file in editor**.
4. Run `setupSpecialGuestSheet` once and approve the requested spreadsheet permissions.
5. In the **Sheet1** tab, enter names under **Guest Name**, one guest or invited household per row. Keep the first row as the header row.

The script adds RSVP columns automatically:

| Guest Name | RSVP Status | Party Size | Message | Submitted At |
| --- | --- | --- | --- | --- |

## Deploy

1. Click **Deploy → New deployment**.
2. Select **Web app**.
3. Set **Execute as** to **Me** and **Who has access** to **Anyone**.
4. Deploy and copy the generated `/exec` URL. This URL will be used by the frontend for guest lookup and RSVP submission.

## Endpoints

### Health check

`GET <WEB_APP_URL>?action=health`

### Check a special guest name

`GET <WEB_APP_URL>?action=guest&name=Joanna%20Doe`

The lookup is case-insensitive and collapses repeated spaces. The full guest list is not publicly exposed.

### Submit an RSVP

`POST <WEB_APP_URL>` with JSON:

```json
{
  "name": "Joanna Doe",
  "status": "Attending",
  "partySize": 1,
  "message": "See you there!"
}
```

Only names already present in **Sheet1** can submit an RSVP. The script updates that guest's row rather than creating an unverified row.

## Guest color identification

The guest name cell and RSVP Status cell are colored automatically:

- **Light red**: pending, blank, declined, or not attending
- **Light green**: `Attending`, `Approved`, `Confirmed`, `Yes`, or `Accepted`

This works both when someone submits through the invitation website and when you manually edit the `RSVP Status` cell in Sheet1. Run `setupSpecialGuestSheet()` once after adding this update to apply the colors to existing rows.

## Important

The Apps Script deployment URL is not included in source control. After deployment, add it to the frontend environment as `VITE_SPECIAL_GUESTS_API_URL`, then connect the RSVP form to it.
