import { Inter, Roboto_Mono } from 'next/font/google';
import localFont from 'next/font/local';


export const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})
 
export const roboto_mono = Roboto_Mono({
  subsets: ['latin'],
  
  display: 'swap',
})

//local fonts

// ...existing code...
export const myFont = localFont({
    src: "./figtree.woff2",
    display: "swap"
})
export const myFont2 = localFont({
    src: "./figtree_n7.woff2",
    display: "swap"
})

export const figtree = localFont({
  src: "./fraunces_n4.woff2",
  variable: "--font-figtree",
  display: "swap",
});

// ...existing code...