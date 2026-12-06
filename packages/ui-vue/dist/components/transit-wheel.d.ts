import { type PropType } from 'vue';
import type { CalculateTransitAspectsResponse } from '../types/index.js';
export interface RoxyTransitWheelProps {
    /** Spec-derived response payload. Pass the raw RoxyAPI response. */
    data?: CalculateTransitAspectsResponse;
    /** Heading above the bi-wheel. Defaults to "Transits". */
    heading?: string;
    /** Natal Ascendant as an ecliptic longitude in degrees (0-360), supplied by the page from a chart endpoint that returns one. Rotates the wheel so that longitude falls on the left horizon and draws the ASC/DSC axis. Leave it unset and the wheel keeps a fixed zodiacal orientation with 0 degrees Aries on the left. */
    ascendant?: number;
    /** The twelve natal house cusps, supplied by the page: the /astrology/natal-chart `houses` array verbatim, or twelve bare cusp longitudes in house order. The transit-aspects response numbers every body by house but returns no cusp longitudes, so this is the only way the wheel can draw the sectors those numbers refer to. Supplying it draws the twelve cusps and their numbers, and rotates the first cusp onto the left horizon unless an ascendant is also given. Anything that does not resolve to houses 1 to 12 with finite longitudes is ignored rather than half drawn. */
    houses?: Array<{
        number: number;
        longitude: number;
    }> | number[];
    /** Endpoint path for built-in self-fetch, e.g. "astrology/natal-chart". Optional: with a publishableKey or submitUrl and no endpoint, the component fetches its default endpoint, or the one its config prop (mode, period, type, spread, detail) selects. Set it to render any other endpoint the component draws. Pass `data` and no key for controlled mode. */
    endpoint?: string;
    /** HTTP method for the self-fetch request. Defaults to the method of the endpoint in use, and to POST beside an explicit endpoint. */
    method?: 'GET' | 'POST';
    /** Browser-safe publishable key (pk_) for self-fetch. A secret key is refused client-side and never sent. */
    publishableKey?: string;
    /** Override the API origin for self-hosted or proxied deployments. Absolute, or relative to the page for a same-origin route. */
    baseUrl?: string;
    /** Your own backend route, which holds the secret key. Every request the component makes, the city search included, is POSTed there as `{ path, method, body, query }` instead of calling RoxyAPI directly, and the component renders the JSON your route returns, so no key of any kind reaches the browser. */
    submitUrl?: string;
    /** An object of your own, sent to your submitUrl route as `context` beside the request, so a page can attach its own verification data to a proxied submission. Passed through untouched and never read by the component: what it holds is for your page and your route to agree on. Unset, nothing is added and the route receives the request exactly as before. Rides the submitUrl path only; a direct call sends what the endpoint declares. */
    submitContext?: Record<string, unknown>;
    /** Where the self-fetch form city search sends its GET, absolute or relative to the page. Optional beside submitUrl, which carries the city search too; set it only to send the city search somewhere else. Unset with no submitUrl, the search calls the public location endpoint. */
    locationUrl?: string;
    /** Override the OpenAPI spec URL the self-fetch form introspects. */
    specUrl?: string;
    /** Response language for self-fetch, forwarded to the API `lang` query parameter (en, tr, de, es, hi, pt, fr, ru). The form never shows a language field; the site owner sets it here. Defaults to English. */
    lang?: string;
    /** Override the self-fetch form submit-button label. Empty derives an outcome-first label from the endpoint (Get reading, Generate, Compare, Cast). */
    submitLabel?: string;
    /** Persist the last self-fetch form values in sessionStorage, keyed by endpoint, and prefill the form when the visitor returns. Off by default. */
    remember?: boolean;
    /** Your own words for a failed self-fetch the API did not explain (a dropped connection, a response with no message). A failure the API explains, such as a spent quota, reads as the API worded it. */
    errorMessage?: string;
    /** Render a small "Spiritual data by RoxyAPI" credit under a self-fetch result, linking back to RoxyAPI. Off by default; set any value to enable, or "off" to force it off. Never shown in controlled mode. */
    attribution?: string;
    /** Render the chart and the data and omit the written interpretation. Off by default. Use it when the page supplies its own words: the wheels, tables, grids, legends and numbers stay, and the interpretive prose is left out of the markup entirely. */
    hideReadings?: boolean;
    /** Comma-separated list of `part` names to take off this component, for example "patterns" or "patterns, legend". Per element rather than per site, so the same component can drop a block on one page and keep it on another with no CSS. Sibling of hideReadings and a different tool: this hides a whole block whatever it contains, where hideReadings drops interpretive prose out of the markup. Names come from the `parts` array in components-catalog.json; a name the component does not carry hides nothing and is not an error. */
    hideSections?: string;
    /** Brand colour as `#rgb` or `#rrggbb`, painted as `--roxy-primary` on this component. Any other value is ignored. */
    brandColor?: string;
    /** Brand accent as `#rgb` or `#rrggbb`, painted as `--roxy-accent` with its ink and focus ring re-derived. Any other value is ignored. */
    brandAccent?: string;
    /** A font pair from `fonts[]` in components-catalog.json, for body text and headings; import `@roxyapi/ui/styles/fonts/{key}.css` once to load its files. Any other value is ignored. */
    font?: 'fraunces-jost' | 'jost' | 'geist' | 'system';
    /** A theme preset from `themes[]` in components-catalog.json that this component draws in with no stylesheet on the page; a report prints in it and a tarot card draws its art in it. Any other value is ignored. */
    theme?: 'practitioner' | 'eucalyptus' | 'kiln' | 'moonlit' | 'celeste';
    /** The signed colour pair a tarot card draws its art in: the query string the RoxyAPI account dashboard prints under "Tarot deck in your colours" (`?primary=...&accent=...&sig=...`). */
    deckColors?: string;
    /** The hemisphere a Moon the component draws is seen from: `south` turns it half a circle. Absent reads as north. */
    hemisphere?: 'north' | 'south';
}
export declare const RoxyTransitWheel: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
    data: {
        type: PropType<RoxyTransitWheelProps['data']>;
    };
    heading: {
        type: PropType<RoxyTransitWheelProps['heading']>;
    };
    ascendant: {
        type: PropType<RoxyTransitWheelProps['ascendant']>;
    };
    houses: {
        type: PropType<RoxyTransitWheelProps['houses']>;
    };
    endpoint: {
        type: PropType<RoxyTransitWheelProps['endpoint']>;
    };
    method: {
        type: PropType<RoxyTransitWheelProps['method']>;
    };
    publishableKey: {
        type: PropType<RoxyTransitWheelProps['publishableKey']>;
    };
    baseUrl: {
        type: PropType<RoxyTransitWheelProps['baseUrl']>;
    };
    submitUrl: {
        type: PropType<RoxyTransitWheelProps['submitUrl']>;
    };
    submitContext: {
        type: PropType<RoxyTransitWheelProps['submitContext']>;
    };
    locationUrl: {
        type: PropType<RoxyTransitWheelProps['locationUrl']>;
    };
    specUrl: {
        type: PropType<RoxyTransitWheelProps['specUrl']>;
    };
    lang: {
        type: PropType<RoxyTransitWheelProps['lang']>;
    };
    submitLabel: {
        type: PropType<RoxyTransitWheelProps['submitLabel']>;
    };
    remember: {
        type: PropType<RoxyTransitWheelProps['remember']>;
    };
    errorMessage: {
        type: PropType<RoxyTransitWheelProps['errorMessage']>;
    };
    attribution: {
        type: PropType<RoxyTransitWheelProps['attribution']>;
    };
    hideReadings: {
        type: PropType<RoxyTransitWheelProps['hideReadings']>;
    };
    hideSections: {
        type: PropType<RoxyTransitWheelProps['hideSections']>;
    };
    brandColor: {
        type: PropType<RoxyTransitWheelProps['brandColor']>;
    };
    brandAccent: {
        type: PropType<RoxyTransitWheelProps['brandAccent']>;
    };
    font: {
        type: PropType<RoxyTransitWheelProps['font']>;
    };
    theme: {
        type: PropType<RoxyTransitWheelProps['theme']>;
    };
    deckColors: {
        type: PropType<RoxyTransitWheelProps['deckColors']>;
    };
    hemisphere: {
        type: PropType<RoxyTransitWheelProps['hemisphere']>;
    };
}>, () => import("vue").VNode<import("vue").RendererNode, import("vue").RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<import("vue").ExtractPropTypes<{
    data: {
        type: PropType<RoxyTransitWheelProps['data']>;
    };
    heading: {
        type: PropType<RoxyTransitWheelProps['heading']>;
    };
    ascendant: {
        type: PropType<RoxyTransitWheelProps['ascendant']>;
    };
    houses: {
        type: PropType<RoxyTransitWheelProps['houses']>;
    };
    endpoint: {
        type: PropType<RoxyTransitWheelProps['endpoint']>;
    };
    method: {
        type: PropType<RoxyTransitWheelProps['method']>;
    };
    publishableKey: {
        type: PropType<RoxyTransitWheelProps['publishableKey']>;
    };
    baseUrl: {
        type: PropType<RoxyTransitWheelProps['baseUrl']>;
    };
    submitUrl: {
        type: PropType<RoxyTransitWheelProps['submitUrl']>;
    };
    submitContext: {
        type: PropType<RoxyTransitWheelProps['submitContext']>;
    };
    locationUrl: {
        type: PropType<RoxyTransitWheelProps['locationUrl']>;
    };
    specUrl: {
        type: PropType<RoxyTransitWheelProps['specUrl']>;
    };
    lang: {
        type: PropType<RoxyTransitWheelProps['lang']>;
    };
    submitLabel: {
        type: PropType<RoxyTransitWheelProps['submitLabel']>;
    };
    remember: {
        type: PropType<RoxyTransitWheelProps['remember']>;
    };
    errorMessage: {
        type: PropType<RoxyTransitWheelProps['errorMessage']>;
    };
    attribution: {
        type: PropType<RoxyTransitWheelProps['attribution']>;
    };
    hideReadings: {
        type: PropType<RoxyTransitWheelProps['hideReadings']>;
    };
    hideSections: {
        type: PropType<RoxyTransitWheelProps['hideSections']>;
    };
    brandColor: {
        type: PropType<RoxyTransitWheelProps['brandColor']>;
    };
    brandAccent: {
        type: PropType<RoxyTransitWheelProps['brandAccent']>;
    };
    font: {
        type: PropType<RoxyTransitWheelProps['font']>;
    };
    theme: {
        type: PropType<RoxyTransitWheelProps['theme']>;
    };
    deckColors: {
        type: PropType<RoxyTransitWheelProps['deckColors']>;
    };
    hemisphere: {
        type: PropType<RoxyTransitWheelProps['hemisphere']>;
    };
}>> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
