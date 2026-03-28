export const useProfile = () => {
  const supabase = useSupabaseClient()

  const getProfile = async () => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .limit(1)
      .single()
    if (error && error.code !== 'PGRST116') throw error
    return data
  }

  const updateProfile = async (profileData) => {
    const { data, error } = await supabase
      .from('profiles')
      .upsert({ ...profileData, updated_at: new Date().toISOString() })
      .select()
      .single()
    if (error) throw error
    return data
  }

  return { getProfile, updateProfile }
}
