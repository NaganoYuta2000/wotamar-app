// 一時的にモックデータを使用（Supabase連携は後日実装予定）
// import { createClient } from '@supabase/supabase-js'

// const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
// const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// if (!supabaseUrl || !supabaseAnonKey) {
//   throw new Error('Missing Supabase environment variables')
// }

// export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Company = {
  id: string;
  name: string;
  industry?: string | null;
  intro: string;
  mbti: string;
};

// モックデータのインポート
export { mockCompanies } from './mockData';
