import { Article, Category, Home, Journal, Profile, Setting } from "@/pages/Dashboard"
import { DashboardHome, SendArticle } from "@/pages/DashboardHome"

export const paths = {
    home: '/',
    login: '/login',
    register: '/register',
    dashboard: '/dashboard',
    category: '/category',
    journal: '/journal',
    article: '/article',
    profile: '/profile',
    settings: '/settings',
    notFound: '*',
    sendArticle: '/send-article',
}

export const DashboardRouteList = [
    {
        id: 1,
        path: paths.home,
        element: <Home />
    },
    {
        id: 2,
        path: paths.category,
        element: <Category />
    },
    {
        id: 3,
        path: paths.journal,
        element: <Journal />
    },
    {
        id: 4,
        path: paths.article,
        element: <Article />
    },
    {
        id: 5,
        path: paths.profile,
        element: <Profile />
    },
    {
        id: 6,
        path: paths.settings,
        element: <Setting />
    },
]

export const DashboardHomeRouteList = [
    {
        id: 1,
        path: paths.home,
        element: <DashboardHome />
    },
    {
        id: 2,
        path: paths.journal,
        element: <Journal />,
    },
    {
        id: 3,
        path: paths.article,
        element: <Article />,
    },
    {
        id: 4,
        path: paths.sendArticle,
        element: <SendArticle />,
    }
]

export const DashboardHomeNavList = [
    {
        key: 1,
        title: 'Bosh sahifa',
        url: paths.home,
    },
    {
        key: 2,
        title: 'Jurnallar',
        url: paths.journal,
    },
    {
        key: 3,
        title: 'Maqolalar',
        url: paths.article,
    },
    {
        key: 4,
        title: 'Maqola yuborish',
        url: paths.sendArticle,
    }
]