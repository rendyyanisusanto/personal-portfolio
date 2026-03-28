export const usePortfolio = () => {
  const supabase = useSupabaseClient()

  const getPublishedPortfolio = async () => {
    const { data, error } = await supabase
      .from('portfolio_items')
      .select('*')
      .eq('status', 'published')
      .order('created_at', { ascending: false })
    if (error) throw error
    return data
  }

  const getPortfolioBySlug = async (slug) => {
    const { data, error } = await supabase
      .from('portfolio_items')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'published')
      .single()
    if (error) throw error
    return data
  }

  const getAllPortfolio = async () => {
    const { data, error } = await supabase
      .from('portfolio_items')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) throw error
    return data
  }

  const getPortfolioById = async (id) => {
    const { data, error } = await supabase
      .from('portfolio_items')
      .select('*')
      .eq('id', id)
      .single()
    if (error) throw error
    return data
  }

  const savePortfolio = async (item) => {
    const { data, error } = await supabase
      .from('portfolio_items')
      .upsert({ ...item, updated_at: new Date().toISOString() })
      .select()
      .single()
    if (error) throw error
    return data
  }

  const deletePortfolio = async (id) => {
    const { error } = await supabase
      .from('portfolio_items')
      .delete()
      .eq('id', id)
    if (error) throw error
  }

  return { 
    getPublishedPortfolio, 
    getPortfolioBySlug, 
    getAllPortfolio, 
    getPortfolioById, 
    savePortfolio, 
    deletePortfolio 
  }
}
