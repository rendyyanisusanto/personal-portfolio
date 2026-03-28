export const useInsights = () => {
  const supabase = useSupabaseClient()

  const getPublishedInsights = async () => {
    const { data, error } = await supabase.from('insight_articles').select('*').eq('status', 'published').order('published_at', { ascending: false })
    if (error) throw error
    return data
  }
  const getInsightBySlug = async (slug) => {
    const { data, error } = await supabase.from('insight_articles').select('*').eq('slug', slug).eq('status', 'published').single()
    if (error) throw error
    return data
  }
  const getAllInsights = async () => {
    const { data, error } = await supabase.from('insight_articles').select('*').order('created_at', { ascending: false })
    if (error) throw error
    return data
  }
  const getInsightById = async (id) => {
    const { data, error } = await supabase.from('insight_articles').select('*').eq('id', id).single()
    if (error) throw error
    return data
  }
  const saveInsight = async (item) => {
    if (item.status === 'published' && !item.published_at) {
      item.published_at = new Date().toISOString()
    }
    const { data, error } = await supabase.from('insight_articles').upsert({ ...item, updated_at: new Date().toISOString() }).select().single()
    if (error) throw error
    return data
  }
  const deleteInsight = async (id) => {
    const { error } = await supabase.from('insight_articles').delete().eq('id', id)
    if (error) throw error
  }
  return { getPublishedInsights, getInsightBySlug, getAllInsights, getInsightById, saveInsight, deleteInsight }
}
