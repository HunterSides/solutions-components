//import { LitElement } from "@arcgis/lumina";
import type { TemplateResult } from 'lit-html';
import { html } from 'lit-html';

interface SolutionItem {
  id: string;
  title: string;
  snippet: string;
  description: string;
  // Add other relevant properties based on the API response
}

interface SolutionResponse {
  total: number;
  start: number;
  num: number;
  nextStart: number;
  results: SolutionItem[];
}

const SOLUTIONURL = "https://www.arcgis.com/sharing/rest/content/groups/966b251241bb4e3bb9ee3f2b92921aa5/search";

export async function querySoluions(keywords: string): Promise<TemplateResult> {
  const solutionsList = await _requestSolutions(keywords);

  console.log(solutionsList);

  if ("error" in solutionsList) {
    return html`<div></div>`;
  }

  return html`
  <calcite-table>
    ${solutionsList.results.map((item) => html`
        <calcite-table-row>
          <calcite-table-cell>
            <calcite-card>
                <span slot="heading">${item.title}</span>
                <span slot="description">${item.snippet}</span>
            </calcite-card>
          </calcite-table-cell>
        </calcite-table-row>
      `)}
  </calcite-table>
  `;
}

async function _requestSolutions(keywords: string): Promise<SolutionResponse | { error: string }> {
  const params = new URLSearchParams();
  params.append("q", keywords);
  params.append("filter", "type:Solution");
  params.append("f", "json");

  try {
    const response = await fetch(
      `${SOLUTIONURL}?${params.toString()}`,
      { method: "GET" }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const data: SolutionResponse = await response.json();
    return data;
  } catch (error) {
    return { error: (error as Error).message };
  }
}


