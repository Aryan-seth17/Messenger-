import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
export { default } from "next-auth/middleware"
import { getToken } from 'next-auth/jwt'
import { get } from 'http'
import { ur } from 'zod/locales'



export async function middleware(request: NextRequest) {

 const token = await getToken({req: request as any})
 const Url = request.nextUrl

 if (token && 
    (
         Url.pathname.startsWith('/sign-in')||
         Url.pathname.startsWith('/sign-up')||
         Url.pathname.startsWith('/verify')||
         Url.pathname.startsWith('/')
          
    )
 ) {
   return NextResponse.redirect(new URL('/dashboard', request.url))
    
 }
  

}

 
export const config = {
  matcher: [
        '/sign-in',
        '/sign-up',
        '/',
        '/dashboad/:path*',
        '/verify/:path*',
  ]
}