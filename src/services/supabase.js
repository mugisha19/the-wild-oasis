import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://fmvhjjrjzvfmdivqtrao.supabase.co";

const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZtdmhqanJqenZmbWRpdnF0cmFvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM0NTI2OTgsImV4cCI6MjA2OTAyODY5OH0.xcX-mCYyxapgfuC9hPED0Jg0Q2xDRlPHvsIDSydAGkM";

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
