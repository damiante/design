import type * as React from 'react';

/** Scene hero: illustration behind, wordmark over its sky. */
export interface HeroProps { title: React.ReactNode; eyebrow?: React.ReactNode; subtitle?: React.ReactNode; art?: React.ReactNode; artLabel?: string; align?: 'left' | 'right'; titleAs?: 'h1' | 'h2'; className?: string }
export declare function Hero(props: HeroProps): React.ReactElement;

export interface SiteNavLink { label: string; href: string; current?: boolean }
export interface SiteNavProps { links: SiteNavLink[]; monogram?: string; homeHref?: string; label?: string }
export declare function SiteNav(props: SiteNavProps): React.ReactElement;

export interface SectionHeadProps { title: React.ReactNode; number?: React.ReactNode }
export declare function SectionHead(props: SectionHeadProps): React.ReactElement;

export interface CardProps extends React.HTMLAttributes<HTMLElement> { eyebrow?: React.ReactNode; meta?: React.ReactNode; title?: React.ReactNode; titleAs?: 'h2' | 'h3' | 'h4'; footer?: React.ReactNode }
export declare function Card(props: CardProps): React.ReactElement;

export interface PostCardProps { title: React.ReactNode; date?: string; excerpt?: React.ReactNode; tags?: string[]; activeTag?: string; href?: string; cta?: string; section?: string; titleAs?: 'h2' | 'h3' | 'h4' }
export declare function PostCard(props: PostCardProps): React.ReactElement;

export interface MeterItem { label: string; value: number /* 0-100 */ }
export interface TastingCardProps { name: React.ReactNode; number?: string; notes?: React.ReactNode; profile?: MeterItem[]; score?: React.ReactNode; caption?: string; section?: string; titleAs?: 'h2' | 'h3' | 'h4' }
export declare function TastingCard(props: TastingCardProps): React.ReactElement;

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'outline'; block?: boolean }
export declare function Button(props: ButtonProps): React.ReactElement;

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> { arrow?: boolean }
export declare function Link(props: LinkProps): React.ReactElement;

export interface ChipProps { active?: boolean; children?: React.ReactNode; className?: string }
export declare function Chip(props: ChipProps): React.ReactElement;

export interface SegmentedProps { options: string[]; label: string; value?: string; defaultValue?: string; onChange?: (value: string) => void }
export declare function Segmented(props: SegmentedProps): React.ReactElement;

export interface SwitchProps { label: React.ReactNode; on?: boolean; defaultOn?: boolean; onChange?: (on: boolean) => void }
export declare function Switch(props: SwitchProps): React.ReactElement;

export interface SliderProps { label: React.ReactNode; value?: number; defaultValue?: number; min?: number; max?: number; unit?: string; format?: (v: number) => string; onChange?: (v: number) => void }
export declare function Slider(props: SliderProps): React.ReactElement;

export interface MeterProps { items: MeterItem[] }
export declare function Meter(props: MeterProps): React.ReactElement;

export interface ScoreProps { value: React.ReactNode; caption?: string }
export declare function Score(props: ScoreProps): React.ReactElement;

declare global { interface Window { Riviera: { Hero: typeof Hero; SiteNav: typeof SiteNav; SectionHead: typeof SectionHead; Card: typeof Card; PostCard: typeof PostCard; TastingCard: typeof TastingCard; Button: typeof Button; Link: typeof Link; Chip: typeof Chip; Segmented: typeof Segmented; Switch: typeof Switch; Slider: typeof Slider; Meter: typeof Meter; Score: typeof Score } } }
