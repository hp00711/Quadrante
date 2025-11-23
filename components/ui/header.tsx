
import * as React from "react";
import { Button } from "./button";
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "./navigation-menu";
import { Menu, MoveRight, X } from "lucide-react";
import { QuadranteLogo } from "../IconComponents";

// Custom Link component to replace next/link for this environment
const Link = ({ href, children, className, onClick, ...props }: any) => (
    <a href={href} className={className} onClick={onClick} {...props}>
        {children}
    </a>
);

function Header1() {
    const navigationItems = [
        {
            title: "Home",
            href: "#",
            description: "",
        },
        {
            title: "Servizi",
            description: "Supporto completo per scuole, aziende e cittadini.",
            items: [
                {
                    title: "Servizi IT (MSP)",
                    href: "#services",
                },
                {
                    title: "Formazione Digitale",
                    href: "#services",
                },
                {
                    title: "Sportello Cittadino",
                    href: "#services",
                },
            ],
        },
        {
            title: "L'Azienda",
            description: "La nostra visione per un territorio connesso.",
            items: [
                {
                    title: "Chi Siamo",
                    href: "#about",
                },
                {
                    title: "Il Team",
                    href: "#team",
                },
                {
                    title: "Clienti",
                    href: "#audience",
                },
                {
                    title: "Dicono di Noi",
                    href: "#testimonials",
                },
            ],
        },
        {
            title: "Prezzi",
            href: "#pricing",
            description: "",
        }
    ];

    const [isOpen, setOpen] = React.useState(false);

    const handleScroll = (e: React.MouseEvent<HTMLElement>, href: string) => {
        e.preventDefault();
        setOpen(false);
        
        if (href === '#') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        const targetId = href.startsWith('#') ? href.substring(1) : href;
        const elem = document.getElementById(targetId);
        
        if (elem) {
             const headerOffset = 80; // Altezza dell'header
             const elementPosition = elem.getBoundingClientRect().top;
             const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
             window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        } else {
            // Fallback se l'elemento non viene trovato o se è un link esterno
            window.location.href = href;
        }
    };

    return (
        <header className="w-full z-50 fixed top-0 left-0 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 transition-all duration-300 supports-[backdrop-filter]:bg-white/60">
            <div className="container relative mx-auto min-h-20 flex gap-4 flex-row justify-between lg:grid lg:grid-cols-3 items-center px-4 sm:px-6 lg:px-8">
                <div className="justify-start items-center gap-4 lg:flex hidden flex-row">
                    <NavigationMenu className="flex justify-start items-start">
                        <NavigationMenuList className="flex justify-start gap-2 flex-row">
                            {navigationItems.map((item) => (
                                <NavigationMenuItem key={item.title}>
                                    {item.href ? (
                                        <>
                                            <NavigationMenuLink asChild>
                                                <Link href={item.href} onClick={(e: any) => handleScroll(e, item.href!)}>
                                                    <Button variant="ghost" className="text-slate-600 hover:text-blue-600 hover:bg-blue-50 font-medium">{item.title}</Button>
                                                </Link>
                                            </NavigationMenuLink>
                                        </>
                                    ) : (
                                        <>
                                            <NavigationMenuTrigger className="font-medium text-sm text-slate-600 hover:text-blue-600 hover:bg-blue-50">
                                                {item.title}
                                            </NavigationMenuTrigger>
                                            <NavigationMenuContent className="!w-[450px] p-4 bg-white/95 backdrop-blur-md border-slate-100 shadow-xl rounded-xl">
                                                <div className="flex flex-col lg:grid grid-cols-2 gap-4">
                                                    <div className="flex flex-col h-full justify-between p-2 rounded-lg bg-slate-50">
                                                        <div className="flex flex-col p-2">
                                                            <p className="text-base font-bold text-slate-900">{item.title}</p>
                                                            <p className="text-slate-500 text-sm mt-2 leading-relaxed">
                                                                {item.description}
                                                            </p>
                                                        </div>
                                                        <Button size="sm" className="mt-4 bg-blue-600 hover:bg-blue-700 text-white w-full shadow-md shadow-blue-200" onClick={(e) => handleScroll(e, '#contact')}>
                                                            Contattaci oggi
                                                        </Button>
                                                    </div>
                                                    <div className="flex flex-col text-sm h-full justify-center">
                                                        {item.items?.map((subItem) => (
                                                            <NavigationMenuLink asChild key={subItem.title}>
                                                                <Link
                                                                    href={subItem.href}
                                                                    onClick={(e: any) => handleScroll(e, subItem.href)}
                                                                    className="flex flex-row justify-between items-center hover:bg-blue-50 text-slate-600 hover:text-blue-700 py-3 px-4 rounded-lg transition-all duration-200"
                                                                >
                                                                    <span>{subItem.title}</span>
                                                                    <MoveRight className="w-4 h-4 text-blue-400" />
                                                                </Link>
                                                            </NavigationMenuLink>
                                                        ))}
                                                    </div>
                                                </div>
                                            </NavigationMenuContent>
                                        </>
                                    )}
                                </NavigationMenuItem>
                            ))}
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>
                <div className="flex lg:justify-center items-center">
                    <Link href="#" onClick={(e: any) => handleScroll(e, '#')} className="flex items-center gap-2 group">
                        <div className="relative">
                            <QuadranteLogo className="h-9 w-9 text-slate-900 group-hover:text-blue-600 transition-colors duration-300" />
                        </div>
                        <p className="font-bold text-xl tracking-tight text-slate-900 group-hover:text-blue-900 transition-colors">Quadrante</p>
                    </Link>
                </div>
                <div className="flex justify-end w-full gap-4">
                    <div className="hidden md:flex gap-3">
                        <Button variant="ghost" className="text-slate-600 hover:text-slate-900" onClick={(e) => handleScroll(e, '#contact')}>
                            Contatti
                        </Button>
                        <Button className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-6 shadow-lg shadow-slate-200 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300" onClick={(e) => handleScroll(e, '#contact')}>Inizia ora</Button>
                    </div>
                </div>
                <div className="flex w-12 shrink lg:hidden items-end justify-end">
                    <Button variant="ghost" size="icon" onClick={() => setOpen(!isOpen)}>
                        {isOpen ? <X className="w-6 h-6 text-slate-900" /> : <Menu className="w-6 h-6 text-slate-900" />}
                    </Button>
                    {isOpen && (
                        <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 py-6 px-6 h-[calc(100vh-5rem)] overflow-y-auto animate-in slide-in-from-top-5">
                            <div className="flex flex-col gap-6">
                                {navigationItems.map((item) => (
                                    <div key={item.title}>
                                        <div className="flex flex-col gap-2">
                                            {item.href ? (
                                                <Link
                                                    href={item.href}
                                                    className="flex justify-between items-center py-2 text-lg font-semibold text-slate-900"
                                                    onClick={(e: any) => handleScroll(e, item.href!)}
                                                >
                                                    <span>{item.title}</span>
                                                    <MoveRight className="w-5 h-5 text-slate-400" />
                                                </Link>
                                            ) : (
                                                <p className="text-lg font-semibold py-2 text-blue-600/80 uppercase tracking-wider text-xs mb-1">{item.title}</p>
                                            )}
                                            {item.items &&
                                                item.items.map((subItem) => (
                                                    <Link
                                                        key={subItem.title}
                                                        href={subItem.href}
                                                        className="flex justify-between items-center pl-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors"
                                                        onClick={(e: any) => handleScroll(e, subItem.href)}
                                                    >
                                                        <span className="font-medium">
                                                            {subItem.title}
                                                        </span>
                                                        <MoveRight className="w-4 h-4 stroke-1 text-slate-300" />
                                                    </Link>
                                                ))}
                                        </div>
                                    </div>
                                ))}
                                <div className="flex flex-col gap-3 mt-6 pb-8">
                                    <Button className="w-full h-12 text-lg rounded-xl bg-blue-600 hover:bg-blue-700 text-white" onClick={(e) => handleScroll(e, '#contact')}>Inizia ora</Button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}

export { Header1 };
