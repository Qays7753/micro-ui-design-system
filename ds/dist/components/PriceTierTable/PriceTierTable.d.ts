import type { PriceTierUnitForms } from '../PriceTierBuilder/index';
import type { PriceTierTableProps } from './PriceTierTable.types';
import './PriceTierTable.css';
/** The price column's heading (FIX-LIBRARY 83): the catalog's defined
 *  form («الكرتونة») when the host passes `unitForms`, else the bare unit
 *  word with its article from the dictionary («سعر الكرتونة»), else
 *  «سعر الوحدة» — the heading names the real unit, never a fixed pack. */
export declare function unitHeading(unit: string | undefined, unitForms?: PriceTierUnitForms): string;
export declare function PriceTierTable({ items, variant, columns, unit, unitForms, highlight, size, locked, className, id, style, ref, ...rest }: PriceTierTableProps): import("react").JSX.Element;
