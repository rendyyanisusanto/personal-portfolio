export const useAchievements = () => {
  const supabase = useSupabaseClient()

  const getAllAchievements = async () => {
    const { data, error } = await supabase.from('achievements').select('*').order('date', { ascending: false })
    if (error) throw error
    return data
  }
  const getAchievementById = async (id) => {
    const { data, error } = await supabase.from('achievements').select('*').eq('id', id).single()
    if (error) throw error
    return data
  }
  const saveAchievement = async (item) => {
    const { data, error } = await supabase.from('achievements').upsert({ ...item, updated_at: new Date().toISOString() }).select().single()
    if (error) throw error
    return data
  }
  const deleteAchievement = async (id) => {
    const { error } = await supabase.from('achievements').delete().eq('id', id)
    if (error) throw error
  }
  return { getAllAchievements, getAchievementById, saveAchievement, deleteAchievement }
}
