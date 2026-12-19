// Small reusable SVG icons, with no additional icon dependency.
export default function Icon({ name, size = 20, ...props }) {
  const shapes = {
    bot: <><rect x="4" y="7" width="16" height="13" rx="4"/><path d="M12 3v4M9 15h6M2 12v4m20-4v4"/><path d="M9 11h.01M15 11h.01" strokeWidth="3"/></>,
    user: <><circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/></>,
    return: <><path d="M9 10H4V5m0 5 4-4a8 8 0 1 1-2 12"/></>,
    refund: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4m4 0h2"/></>,
    exchange: <><path d="M4 7h15m-4-4 4 4-4 4M20 17H5m4-4-4 4 4 4"/></>,
    truck: <><path d="M3 5h12v12H3zM15 9h4l3 4v4h-7"/><circle cx="7.5" cy="18" r="2.5" fill="currentColor" stroke="none"/><circle cx="18.5" cy="18" r="2.5" fill="currentColor" stroke="none"/></>,
    send: <><path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></>,
    sparkles: <><path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3ZM5 2v4M3 4h4m14 13v4m-2-2h4"/></>,
    alert: <><circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 4h.01"/></>,
    moon: <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></>,
  };
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{shapes[name]}</svg>;
}
