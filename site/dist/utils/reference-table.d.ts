/**
 * The full-bleed reference grid of a Vedic card: a scroll box holding a table whose first column names the row, whose short cells are comparable and whose last column is prose.
 *
 * @remarks
 * Opt in with `class="stacked"` on the table, `data-inline` plus a translated `data-label` on every short cell and `class="name"` on the first; the prose cell is `class="meaning"` and a row that leads takes `class="lead-row"`. Wide, the short cells wrap so the prose keeps its measure; below 55rem, where eight columns no longer fit beside the prose, each row becomes its name, one flowing line of labelled cells and the prose at the full card width.
 */
export declare const referenceTableStyles: import("lit").CSSResult[];
