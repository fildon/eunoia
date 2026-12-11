import { createClient } from "@/lib/supabase/server";
import { listEntries } from "@/lib/moodEntries";
import { MoodHistoryList } from "@/components/MoodHistoryList";
import { PastDayPicker } from "@/components/PastDayPicker";
import { Page } from "@/components/Page";
import { getRequestToday } from "@/lib/timeZone";

export default async function HistoryPage() {
  const supabase = await createClient();
  const [entries, today] = await Promise.all([listEntries(supabase), getRequestToday()]);

  return (
    <Page title="History">
      <PastDayPicker today={today} />
      <MoodHistoryList entries={entries} />
    </Page>
  );
}
