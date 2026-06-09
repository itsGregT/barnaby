import type { Campaign } from "@/src/types/campaign";
import { supabase } from "@/src/lib/supabase";

export async function getCampaigns(): Promise<Campaign[]> {
	const {data, error} = await supabase
        .from('campaigns')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error("Error fetching campaigns:", error);
        throw new Error("Failed to fetch campaigns " + error.message);
    }

    return data ?? [];
}