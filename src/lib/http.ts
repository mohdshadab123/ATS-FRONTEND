export async function api(path: string, opts: any = {}){
  const token = localStorage.getItem('token')
  const tenant = localStorage.getItem('tenant_id')
  opts.headers = Object.assign({'Content-Type':'application/json'}, opts.headers||{})
  if(token) (opts.headers as any)['Authorization'] = 'Bearer ' + token
  if(tenant) (opts.headers as any)['X-Tenant-ID'] = tenant
  const res = await fetch('/api'+path, opts)
  if(!res.ok) throw new Error(await res.text())
  return res.json()
}