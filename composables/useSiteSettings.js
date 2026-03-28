export const useSiteSettings = () => {
  const supabase = useSupabaseClient()

  const getSettings = async () => {
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .limit(1)
      .single()
    if (error && error.code !== 'PGRST116') throw error
    return data
  }

  const updateSettings = async (settings) => {
    const { data, error } = await supabase
      .from('site_settings')
      .upsert({ ...settings, updated_at: new Date().toISOString() })
      .select()
      .single()
    if (error) throw error
    return data
  }

  return { getSettings, updateSettings }
}
