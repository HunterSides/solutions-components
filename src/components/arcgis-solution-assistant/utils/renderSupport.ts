//import { LitElement } from "@arcgis/lumina";
import type { TemplateResult } from 'lit-html';
import { html } from 'lit-html';
import type { DisplayMessage } from '../arcgis-solution-assistant';

export type SchemaData = Record<string, Record<string, unknown[]>[]>;

export type SolutionSchema = {
  title: string;
  snippet: string;
}

export function generateCalciteTable(category: string, items: unknown[]): TemplateResult {
  if (!items.length) {
    return html``;
  }

  // Extract column names dynamically
  const columns = Object.keys(items[0] as Record<string, unknown>);

  // Find index of "description" column (if it exists)
  const descriptionIndex = columns.indexOf("description");

  return html`
    <h2>Table: ${category}</h2>
    <calcite-table>
      <calcite-table-row slot="table-header">
        ${columns.map(
          (col) => html`
            <calcite-table-header heading="${col === 'description' ? 'Info' : col}" description=""></calcite-table-header>
          `
        )}
      </calcite-table-row>
      ${items.map(
        (item) => {
          if (typeof item !== "object" || item === null) {
            return html``; // Ensure item is a valid object
          }
          const typedItem = item as Record<string, unknown>;
          return html`
            <calcite-table-row>
              ${columns.map((col, index) => {
                // If the column is "description", render an icon instead of text
                if (index === descriptionIndex) {
                  return html`
                    <calcite-table-cell>
                      <calcite-popover heading="Info" label="Additional information about this field" reference-element="${category}-${typedItem[col]}" autoClose>
                        ${typedItem[col]}
                        <p></p>
                        ${typedItem.domain ? Array.isArray(typedItem.domain) ? html`<p>List of values (domains): ${typedItem.domain.join(", ")}</p>` : html`<p>List of values (domains): ${typedItem.domain}</p>` : "" }
                      </calcite-popover>
                      <calcite-icon icon="information" scale="s" id="${category}-${typedItem[col]}"></calcite-icon>
                    </calcite-table-cell>
                  `;
                }

                const value = typedItem[col];
                const displayValue = Array.isArray(value)
                  ? value.join(", ") // Safe call for arrays
                  : value ?? "N/A"; // Default to "N/A" if value is undefined or null

                return html`<calcite-table-cell>${displayValue}</calcite-table-cell>`;
              })}
            </calcite-table-row>
          `;
        }
      )}
    </calcite-table>
  `;
}

export function renderTable(jsonData: SchemaData): TemplateResult {
  return html`
    <div>
      ${Object.entries(jsonData).map(([category, items]) => generateCalciteTable(category, items))}
    </div>
  `;
}

export function renderExistingSolutionsTable(message: DisplayMessage): TemplateResult {
  const limitCount = 3;
  const messageJson = message.text as SolutionSchema[];
  const subList = messageJson.length > limitCount ? messageJson.slice(0, limitCount) : messageJson;
    return html`
    <div><calcite-table>
      ${subList.map((item) => html`
          <calcite-table-row>
            <calcite-table-cell>
              <calcite-card>
                  <span slot="heading">${item.title}</span>
                  <span slot="description">${item.snippet}</span>
                  <calcite-button>Deploy Solution</calcite-button>
              </calcite-card>
            </calcite-table-cell>
          </calcite-table-row>
        `)}
        ${message.customBuild !== "" ? html`
          </calcite-table>
          <calcite-table>
            <calcite-table-row>
              <calcite-table-cell>
                <calcite-card>
                    <calcite-button>Create your own ${message.customBuild} solution</calcite-button>
                </calcite-card>
              </calcite-table-cell>
            </calcite-table-row>
          </calcite-table>
          `:""
        }
    </div>
    `;
}
//}

