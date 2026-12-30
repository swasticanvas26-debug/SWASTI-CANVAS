import { requireRole } from '@/lib/auth'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import MainLayout from '@/components/layout/MainLayout'
import Navbar from '@/components/layout/Navbar'
import AdminSidebar from '@/components/layout/AdminSidebar'
import AdminOverview from '@/components/admin/AdminOverview'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const user = await requireRole(['admin'])
  const supabase = await createSupabaseServerClient()

  const [
    { count: pendingCount },
    { count: activeCount },
    { data: pendingArtworks },
    { data: activeListings },
    { data: totalSalesData },
    { data: pendingOrders },
    { data: allOrders },
  ] = await Promise.all([
    supabase.from('artworks').select('id', { count: 'exact', head: true }).eq('status', 'pending_approval'),
    supabase.from('artworks').select('id', { count: 'exact', head: true }).eq('status', 'listed'),
    supabase.from('artworks').select(`*, seller:users!artworks_seller_id_fkey(id, name)`).eq('status', 'pending_approval').order('created_at'),
    supabase.from('artworks').select(`*, seller:users!artworks_seller_id_fkey(id, name)`).eq('status', 'listed').order('created_at', { ascending: false }),
    supabase.from('orders').select('amount_paid').eq('payment_status', 'confirmed'),
    supabase.from('orders').select(`*, artwork:artworks(id, title, image_url), user:users(id, name, email)`).eq('payment_status', 'pending').order('purchased_at', { ascending: false }),
    supabase.from('orders').select(`*, artwork:artworks(id, title, image_url), user:users(id, name, email)`).order('purchased_at', { ascending: false }),
  ])

  const totalSales = totalSalesData?.reduce((sum, o) => sum + (o.amount_paid ?? 0), 0) ?? 0

  return (
    <MainLayout>
      <Navbar user={user} />
      <div className="flex flex-col md:flex-row min-h-screen">
        <AdminSidebar pendingCount={pendingCount ?? 0} />
        <main className="flex-1 p-4 sm:p-6 overflow-x-hidden min-w-0">
          <AdminOverview
            user={user as any}
            totalSales={totalSales}
            activeArtworks={activeCount ?? 0}
            pendingApprovals={pendingCount ?? 0}
            sellerRequests={0}
            pendingOrders={pendingOrders ?? []}
            allOrders={allOrders ?? []}
            pendingArtworks={(pendingArtworks ?? []).map((a: any) => ({
              ...a,
              offer: Array.isArray(a.offer) ? (a.offer[0] ?? null) : null,
            }))}
            activeListings={(activeListings ?? []).map((a: any) => ({
              ...a,
              offer: Array.isArray(a.offer) ? (a.offer.find((o: any) => new Date(o.valid_until) > new Date()) ?? null) : null,
            }))}
          />
        </main>
      </div>
    </MainLayout>
  )
}
