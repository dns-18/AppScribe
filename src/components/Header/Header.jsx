import { useEffect, useState } from 'react'
import { Logo } from '../index'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { Button } from '../ui/button'
import { Avatar, AvatarFallback } from '../ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu'
import {
  LayoutDashboard, LibraryBig, PenLine, LogIn, UserPlus,
  LogOut, Menu, PanelLeftClose, PanelLeftOpen, Plus,
} from 'lucide-react'
import authService from '../../appwrite/auth'
import { logout } from '../../store/authSlice'

function Header() {
  const authStatus = useSelector((state) => state.auth.status)
  const userData = useSelector((state) => state.auth.userData)
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch()
  const [collapsed, setCollapsed] = useState(false)

  useEffect(() => {
    document.documentElement.style.setProperty('--sidebar-w', collapsed ? '80px' : '264px')
  }, [collapsed])

  const navItems = [
    { name: 'Dashboard', slug: '/', active: true, icon: LayoutDashboard },
    { name: 'Library', slug: '/all-posts', active: true, icon: LibraryBig },
    { name: 'New document', slug: '/add-post', active: authStatus, icon: PenLine },
    { name: 'Sign in', slug: '/login', active: !authStatus, icon: LogIn },
    { name: 'Create account', slug: '/signup', active: !authStatus, icon: UserPlus },
  ]

  const initialsSource = userData?.name?.trim() || userData?.email?.split('@')[0] || 'U'
  const initials = initialsSource.split(/[\s._-]+/).filter(Boolean).slice(0, 2)
    .map((part) => part[0]).join('').toUpperCase() || 'U'

  const logoutHandler = () => {
    authService.logout().then(() => {
      dispatch(logout())
      navigate('/')
    })
  }

  const isCurrent = (slug) =>
    slug === '/' ? location.pathname === '/' : location.pathname.startsWith(slug)

  const navLink = (item) => {
    const Icon = item.icon
    const current = isCurrent(item.slug)
    return (
      <li key={item.name}>
        <button
          onClick={() => navigate(item.slug)}
          title={collapsed ? item.name : undefined}
          className={`group relative flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
            current
              ? 'bg-cobalt-surface text-white shadow-[inset_0_0_0_1px_rgba(37,99,235,0.45)]'
              : 'text-ink-secondary hover:bg-surface-elevated hover:text-ink'
          } ${collapsed ? 'justify-center px-0' : ''}`}
        >
          {current && <span className="lime-dot absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />}
          <Icon className={`h-[18px] w-[18px] flex-none ${current ? 'text-cobalt-soft' : ''}`} />
          {!collapsed && <span className="truncate">{item.name}</span>}
        </button>
      </li>
    )
  }

  return (
    <>
      {/* ---------- Desktop sidebar ---------- */}
      <aside
        className="fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-line bg-[#0C0F16]/95 backdrop-blur-xl transition-[width] duration-300 lg:flex"
        style={{ width: 'var(--sidebar-w, 264px)' }}
      >
        <div className={`flex items-center px-5 pb-2 pt-6 ${collapsed ? 'justify-center px-0' : 'justify-between'}`}>
          <Link to="/" aria-label="AppScribe home">
            {collapsed ? <Logo markOnly width="38px" /> : <Logo width="150px" />}
          </Link>
          {!collapsed && (
            <button
              onClick={() => setCollapsed(true)}
              aria-label="Collapse sidebar"
              className="rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-surface-elevated hover:text-ink"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          )}
        </div>
        {collapsed && (
          <button
            onClick={() => setCollapsed(false)}
            aria-label="Expand sidebar"
            className="mx-auto mt-2 rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-surface-elevated hover:text-ink"
          >
            <PanelLeftOpen className="h-4 w-4" />
          </button>
        )}

        {!collapsed && <p className="mono-label px-5 pb-2 pt-6">Workspace</p>}
        <nav className="px-3 pt-2" aria-label="Primary">
          <ul className="space-y-1">{navItems.filter((i) => i.active).map(navLink)}</ul>
        </nav>

        {authStatus && !collapsed && (
          <div className="px-4 pt-6">
            <Button className="w-full" onClick={() => navigate('/add-post')}>
              <Plus className="h-4 w-4" /> Create new document
            </Button>
          </div>
        )}
        {authStatus && collapsed && (
          <div className="flex justify-center pt-6">
            <Button size="icon" aria-label="Create new document" onClick={() => navigate('/add-post')}>
              <Plus className="h-5 w-5" />
            </Button>
          </div>
        )}

        {!authStatus && !collapsed && (
          <div className="panel-blue mx-4 mt-8 p-4">
            <div className="flex items-center gap-2">
              <span className="lime-dot" aria-hidden="true" />
              <p className="mono-label !text-[#9DBEFF]">Start writing</p>
            </div>
            <p className="mt-2.5 text-sm leading-6 text-ink-secondary">
              Draft, review and publish from one calm, developer-grade desk.
            </p>
            <Button size="sm" className="mt-3.5 w-full" onClick={() => navigate('/signup')}>
              Create free account
            </Button>
          </div>
        )}

        <div className="mt-auto border-t border-line p-4">
          {authStatus ? (
            <div className={`flex items-center gap-3 ${collapsed ? 'flex-col' : ''}`}>
              <Avatar className="h-9 w-9 flex-none ring-1 ring-cobalt/50">
                <AvatarFallback className="bg-cobalt-surface font-mono text-xs font-semibold text-[#9DBEFF]">
                  {initials}
                </AvatarFallback>
              </Avatar>
              {!collapsed && (
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">{userData?.name || 'Account'}</p>
                  <p className="truncate text-xs text-ink-muted">{userData?.email}</p>
                </div>
              )}
              <button
                onClick={logoutHandler}
                aria-label="Log out"
                title="Log out"
                className="rounded-lg p-2 text-ink-muted transition-colors hover:bg-surface-elevated hover:text-ink"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            !collapsed && <p className="mono-label text-center">Midnight Cobalt · v2</p>
          )}
        </div>
      </aside>

      {/* ---------- Mobile / tablet top bar ---------- */}
      <header className="sticky top-0 z-40 border-b border-line bg-midnight/85 backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
          <Link to="/" aria-label="AppScribe home">
            <Logo width="132px" />
          </Link>
          <div className="ml-auto flex items-center gap-2">
            {authStatus && (
              <Button size="sm" onClick={() => navigate('/add-post')}>
                <Plus className="h-4 w-4" /> New
              </Button>
            )}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-60 border-line bg-surface-elevated">
                {authStatus && (
                  <>
                    <DropdownMenuLabel className="font-normal">
                      <p className="truncate text-sm font-medium text-ink">{userData?.name || 'Account'}</p>
                      <p className="truncate text-xs text-ink-muted">{userData?.email}</p>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-line" />
                  </>
                )}
                {navItems.filter((i) => i.active).map((item) => {
                  const Icon = item.icon
                  return (
                    <DropdownMenuItem
                      key={item.name}
                      onClick={() => navigate(item.slug)}
                      className={isCurrent(item.slug) ? 'bg-cobalt-surface text-ink' : 'text-ink-secondary'}
                    >
                      <Icon className="h-4 w-4" /> {item.name}
                    </DropdownMenuItem>
                  )
                })}
                {authStatus && (
                  <>
                    <DropdownMenuSeparator className="bg-line" />
                    <DropdownMenuItem onClick={logoutHandler} className="text-ink-secondary">
                      <LogOut className="h-4 w-4" /> Log out
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>
    </>
  )
}

export default Header
