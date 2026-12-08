/**
 * Example searches offered when the search panel opens. Each one asks the same question twice:
 * as a keyword search and as a SPARQL query over the site's RDF graph. A test checks that both
 * return the same publications, talks, posters, and software, so keep them in step when editing.
 */
export interface SearchExample {
  id: string;
  label: string;
  keyword: string;
  sparql: string;
}

const PREFIXES = `PREFIX ec: <https://eliascrum.info/vocab#>
PREFIX schema: <https://schema.org/>
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>`;

/**
 * Every listed kind of work, with its type name, title, and date where one is recorded.
 * Dates compare as text so full ISO dates and year-only dates ("2027") sort together.
 */
function entriesWhere(question: string, condition: string): string {
  return `# ${question}
${PREFIXES}

SELECT ?title ?type ?date ?entry
WHERE {
  VALUES ?kind { ec:Publication ec:Talk ec:Poster ec:Software }
  ?entry a ?kind ;
    schema:name ?title .
${condition}
  BIND(STRAFTER(STR(?kind), "#") AS ?type)
  OPTIONAL { ?entry ec:sortDate|ec:displayDate|ec:sortDateText ?recorded }
  BIND(STR(?recorded) AS ?date)
}
ORDER BY DESC(?date) ?title
LIMIT 20
`;
}

export const SEARCH_EXAMPLES: SearchExample[] = [
  {
    id: "phages",
    label: "Viruses living in your pee",
    keyword: "bacteriophage",
    sparql: entriesWhere(
      "Viruses living in your pee: work tagged Bacteriophage, the viruses that infect bacteria.",
      `  ?entry ec:hasTopicTag ?topic .
  ?topic skos:prefLabel "Bacteriophage" .`,
    ),
  },
  {
    id: "federation",
    label: "Does SPARQL federation work?",
    keyword: "federation",
    sparql: entriesWhere(
      "Does SPARQL federation work? Work whose title or summary mentions federation.",
      `  ?entry ec:summary ?summary .
  FILTER(CONTAINS(LCASE(CONCAT(?title, " ", ?summary)), "federation"))`,
    ),
  },
  {
    id: "vcf",
    label: "Genomic variants (VCF) as RDF",
    keyword: "vcf",
    sparql: entriesWhere(
      "Genomic variants as RDF: work whose title or summary mentions VCF, the variant call format.",
      `  ?entry ec:summary ?summary .
  FILTER(CONTAINS(LCASE(CONCAT(?title, " ", ?summary)), "vcf"))`,
    ),
  },
];
