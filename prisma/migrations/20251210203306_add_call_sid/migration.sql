-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_CallLog" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "business_id" TEXT NOT NULL,
    "call_sid" TEXT,
    "caller_number" TEXT NOT NULL,
    "transcript" TEXT NOT NULL,
    "call_summary" TEXT,
    "intent" TEXT,
    "appointment_id" TEXT,
    "status" TEXT NOT NULL DEFAULT 'in-progress',
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "CallLog_business_id_fkey" FOREIGN KEY ("business_id") REFERENCES "Business" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "CallLog_appointment_id_fkey" FOREIGN KEY ("appointment_id") REFERENCES "Appointment" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_CallLog" ("appointment_id", "business_id", "call_summary", "caller_number", "created_at", "id", "intent", "transcript") SELECT "appointment_id", "business_id", "call_summary", "caller_number", "created_at", "id", "intent", "transcript" FROM "CallLog";
DROP TABLE "CallLog";
ALTER TABLE "new_CallLog" RENAME TO "CallLog";
CREATE UNIQUE INDEX "CallLog_call_sid_key" ON "CallLog"("call_sid");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
