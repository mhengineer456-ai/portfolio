/**
 * Google Apps Script — Portfolio Recruiter & Client Inquiry Handler
 * Saves submissions to Google Sheets AND sends an instant HTML email to Paras Goyal.
 *
 * SETUP INSTRUCTIONS:
 * 1. Open Google Sheets (https://sheets.new) and create a new spreadsheet.
 * 2. Go to Extensions -> Apps Script.
 * 3. Delete any default code and paste this entire script.
 * 4. Click Save (Ctrl+S), then click Deploy -> New deployment.
 * 5. Select type: "Web app".
 *    - Description: Portfolio Contact Handler
 *    - Execute as: "Me (paras.goyal.it@gmail.com)"
 *    - Who has access: "Anyone"
 * 6. Click Deploy, authorize permissions, and copy the Web app URL (ends in /exec).
 * 7. Paste that URL into `googleScriptUrl` in `src/data/portfolioData.js`.
 */

const RECIPIENT_EMAIL = "paras.goyal.it@gmail.com";
const SHEET_NAME = "Portfolio Inquiries";

function doPost(e) {
  try {
    const data = parsePayload_(e);

    if (!data.name || !data.email || !data.message) {
      return jsonResponse_({ status: "error", message: "Missing required fields." });
    }

    const timestampIST = Utilities.formatDate(
      new Date(),
      "Asia/Kolkata",
      "dd MMM yyyy, hh:mm:ss a"
    );

    const sheet = getOrCreateSheet_();
    sheet.appendRow([
      timestampIST,
      data.name,
      data.email,
      data.company || "Not Specified",
      data.opportunityType || "Not Specified",
      data.workMode || "Not Specified",
      data.message,
      "New",
    ]);

    sendNotificationEmail_(data, timestampIST);

    return jsonResponse_({
      status: "success",
      message: "Inquiry saved to Google Sheet and email notification sent.",
    });
  } catch (err) {
    return jsonResponse_({ status: "error", message: err.toString() });
  }
}

function doGet() {
  return jsonResponse_({
    status: "ok",
    service: "Paras Goyal Portfolio Contact Webhook",
  });
}

function parsePayload_(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (_) {
      // Fallback to form parameters if not JSON
    }
  }
  return (e && e.parameter) || {};
}

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    const headers = [
      "Timestamp (IST)",
      "Recruiter / Contact Name",
      "Work Email",
      "Company / Organization",
      "Opportunity Type",
      "Work Arrangement",
      "Job Description / Message",
      "Status",
    ];
    sheet.appendRow(headers);

    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange
      .setFontWeight("bold")
      .setBackground("#1e1b4b")
      .setFontColor("#ffffff");
    sheet.setFrozenRows(1);
    sheet.setColumnWidths(1, headers.length, 190);
    sheet.setColumnWidth(7, 360);
  }

  return sheet;
}

function sendNotificationEmail_(data, timestampIST) {
  const subject = `[Portfolio Inquiry] ${data.opportunityType || "Opportunity"} — ${data.name} (${data.company || "Direct"})`;

  const htmlBody = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 620px; margin: 0 auto; background: #0b0f19; color: #e2e8f0; border-radius: 12px; overflow: hidden; border: 1px solid #1e293b;">
      <div style="background: linear-gradient(135deg, #4f46e5, #7c3aed); padding: 20px 24px;">
        <h2 style="margin: 0; color: #ffffff; font-size: 18px;">New Recruiter / Client Inquiry</h2>
        <p style="margin: 4px 0 0; color: #e0e7ff; font-size: 12px;">Received on ${timestampIST} IST</p>
      </div>
      <div style="padding: 24px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #94a3b8; width: 160px;"><strong>Name:</strong></td>
            <td style="padding: 8px 0; color: #ffffff;">${escapeHtml_(data.name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #94a3b8;"><strong>Work Email:</strong></td>
            <td style="padding: 8px 0;"><a href="mailto:${escapeHtml_(data.email)}" style="color: #818cf8;">${escapeHtml_(data.email)}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #94a3b8;"><strong>Company:</strong></td>
            <td style="padding: 8px 0; color: #ffffff;">${escapeHtml_(data.company || "Not Specified")}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #94a3b8;"><strong>Opportunity Type:</strong></td>
            <td style="padding: 8px 0; color: #34d399; font-weight: 600;">${escapeHtml_(data.opportunityType || "Not Specified")}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #94a3b8;"><strong>Work Arrangement:</strong></td>
            <td style="padding: 8px 0; color: #ffffff;">${escapeHtml_(data.workMode || "Not Specified")}</td>
          </tr>
        </table>

        <div style="margin-top: 18px; padding: 16px; background: #111827; border-radius: 8px; border: 1px solid #1f2937;">
          <div style="font-size: 12px; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px;">Message / Job Description</div>
          <div style="color: #f8fafc; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml_(data.message)}</div>
        </div>

        <p style="margin-top: 20px; font-size: 12px; color: #64748b;">
          Tip: Hit <strong>Reply</strong> directly to respond to ${escapeHtml_(data.name)} (${escapeHtml_(data.email)}). This inquiry has also been logged in your Google Sheet.
        </p>
      </div>
    </div>
  `;

  MailApp.sendEmail({
    to: RECIPIENT_EMAIL,
    replyTo: data.email,
    subject: subject,
    htmlBody: htmlBody,
  });
}

function escapeHtml_(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
