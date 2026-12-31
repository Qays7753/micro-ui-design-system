/**
 * AdminFrame.types.ts — MICRO-ADMIN (31/12/2026, approved by the owner):
 * the console's frame. From breakpoint.laptop-min (1024) up: a fixed side
 * navigation and a top bar with the search. Below it: a top bar with the
 * menu, the page's name and a search button; the menu opens the same
 * navigation inside SidePanel. The app owns the route and every number.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface AdminFrameItem {
    value: string;
    label: string;
    icon: ReactNode;
    /** The count beside the name, ready to read («7», «100+»). */
    count?: string;
    /** Something new, without a number (a new fault). */
    dot?: boolean;
}
export interface AdminFrameProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onChange' | 'title'> {
    /** The navigation's accessible name and the panel's title («إدارة مايكرو»). */
    label: string;
    /** Mark and words at the top of the navigation. */
    brand: ReactNode;
    /** The groups in order; a gap parts them, no headings. */
    groups: readonly (readonly AdminFrameItem[])[];
    /** The current page. */
    value: string;
    onChange: (value: string) => void;
    /** The page's name in the phone bar. */
    title: string;
    /** Phone: a way back instead of the menu, while one item is open. */
    back?: {
        label: string;
        onPress: () => void;
    };
    /** Laptop: the search field. `/` focuses its input, by the key's PLACE
     *  (so it works on an Arabic keyboard), never while typing. */
    search: ReactNode;
    /** Phone: opens the search. */
    onSearch: () => void;
    searchLabel: string;
    /** The end of the top bar on the laptop, and under the menu on the
     *  phone (the admin's name). One press inside it closes the menu. */
    end?: ReactNode;
    /** A line across the top of every page (offline). */
    banner?: ReactNode;
    /** The count told on the phone's menu button. */
    menuCount?: string;
    /** `pane` = the page fills the frame and scrolls inside itself
     *  (SplitView). Default `page` = the page scrolls as one column. */
    layout?: 'page' | 'pane';
    children: ReactNode;
    ref?: Ref<HTMLDivElement>;
}
