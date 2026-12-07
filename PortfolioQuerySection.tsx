import { useMemo, useState } from "react";
import { SITE } from "./site";
import { ChromeHeading } from "./ChromeHeading";

interface PortfolioRow {
  type: string;
  title: string;
  category: string;
  status: string;
  summary: string;
}

interface QueryResult {
  columns: string[];
  rows: Array<Record<string, string | number>>;
  message: string;
}

const COLUMNS = ["type", "title", "category", "status", "summary"] as const;
const INITIAL_QUERY = "SELECT * FROM portfolio";

const PRESETS = [
  {
    label: "Projects",
    query: "SELECT title, category, status FROM portfolio WHERE type = 'project'",
  },
  {
    label: "Skills",
    query: "SELECT title, category, status FROM portfolio WHERE type = 'skill' LIMIT 8",
  },
  {
    label: "Education",
    query: "SELECT * FROM portfolio WHERE type = 'education'",
  },
  {
    label: "Count records",
    query: "SELECT COUNT(*) FROM portfolio",
  },
];

function createPortfolioRows(): PortfolioRow[] {
  const education: PortfolioRow = {
    type: "education",
    title: "B.Tech CSE (Data Science)",
    category: "GTBIT · GGSIPU",
    status: "First year",
    summary:
      "Building foundations in computer science and data science through study and hands-on projects.",
  };
  const projects = SITE.projects.map((project): PortfolioRow => ({
    type: "project",
    title: project.title,
    category: project.subtitle,
    status: project.status,
    summary: project.description,
  }));
  const skills = SITE.techStack.flatMap((group) =>
    group.items.map((skill): PortfolioRow => ({
      type: "skill",
      title: skill,
      category: group.category,
      status:
        group.category === "Learning Now" ? "Currently learning" : "In profile",
      summary: `${skill} is listed in the ${group.category} focus area.`,
    }))
  );
  const achievements = SITE.achievements.map((achievement): PortfolioRow => ({
    type: "achievement",
    title: achievement.title,
    category: achievement.meta,
    status: achievement.badge,
    summary: achievement.summary,
  }));

  return [education, ...projects, ...skills, ...achievements];
}

function runPortfolioQuery(
  query: string,
  data: PortfolioRow[]
): QueryResult {
  const normalized = query.trim().replace(/;\s*$/, "");
  const match = normalized.match(
    /^SELECT\s+(\*|COUNT\(\*\)|[a-z_,\s]+)\s+FROM\s+portfolio(?:\s+WHERE\s+([a-z_]+)\s*(=|LIKE)\s*'([^']*)')?(?:\s+ORDER\s+BY\s+([a-z_]+)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/i
  );

  if (!match) {
    throw new Error(
      "Use a read-only SELECT from portfolio. Supported clauses: WHERE, ORDER BY, and LIMIT."
    );
  }

  const [
    ,
    selection = "*",
    whereColumn,
    whereOperator,
    whereValue,
    orderColumn,
    orderDirection,
    limitValue,
  ] = match;
  const column = whereColumn?.toLowerCase();
  if (column && !COLUMNS.includes(column as (typeof COLUMNS)[number])) {
    throw new Error(`Unknown portfolio column: ${whereColumn}.`);
  }

  let rows = [...data];
  if (column && whereOperator && whereValue !== undefined) {
    const needle = whereValue.toLowerCase();
    rows = rows.filter((row) => {
      const value = row[column as keyof PortfolioRow].toLowerCase();
      if (whereOperator.toUpperCase() === "LIKE") {
        const partial = needle.replace(/%/g, "");
        return value.includes(partial);
      }
      return value === needle;
    });
  }

  if (orderColumn) {
    const key = orderColumn.toLowerCase();
    if (!COLUMNS.includes(key as (typeof COLUMNS)[number])) {
      throw new Error(`Unknown portfolio column: ${orderColumn}.`);
    }
    const direction = orderDirection?.toUpperCase() === "DESC" ? -1 : 1;
    rows.sort((a, b) =>
      a[key as keyof PortfolioRow].localeCompare(
        b[key as keyof PortfolioRow]
      ) * direction
    );
  }

  if (limitValue) {
    const limit = Number(limitValue);
    if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100) {
      throw new Error("LIMIT must be a whole number between 1 and 100.");
    }
    rows = rows.slice(0, limit);
  }

  if (selection.toUpperCase() === "COUNT(*)") {
    return {
      columns: ["count"],
      rows: [{ count: rows.length }],
      message: `1 row returned · ${rows.length} matching records`,
    };
  }

  const columns =
    selection.trim() === "*"
      ? [...COLUMNS]
      : selection.split(",").map((name) => name.trim().toLowerCase());
  const invalidColumn = columns.find(
    (name) => !COLUMNS.includes(name as (typeof COLUMNS)[number])
  );
  if (invalidColumn) {
    throw new Error(`Unknown portfolio column: ${invalidColumn}.`);
  }

  return {
    columns,
    rows: rows.map((row) =>
      Object.fromEntries(
        columns.map((name) => [
          name,
          row[name as keyof PortfolioRow],
        ])
      )
    ),
    message: `${rows.length} row${rows.length === 1 ? "" : "s"} returned`,
  };
}

export function PortfolioQuerySection() {
  const data = useMemo(createPortfolioRows, []);
  const [query, setQuery] = useState(INITIAL_QUERY);
  const [result, setResult] = useState<QueryResult>(() =>
    runPortfolioQuery(INITIAL_QUERY, createPortfolioRows())
  );
  const [error, setError] = useState("");

  const execute = (nextQuery = query) => {
    try {
      const nextResult = runPortfolioQuery(nextQuery, data);
      setQuery(nextQuery);
      setResult(nextResult);
      setError("");
    } catch (queryError) {
      setError(
        queryError instanceof Error
          ? queryError.message
          : "The query could not be completed."
      );
    }
  };

  return (
    <section
      id="query"
      aria-labelledby="portfolio-query-heading"
      className="portfolio-query-section"
    >
      <div className="portfolio-query-inner">
        <header className="portfolio-query-heading">
          <span className="page-kicker">A READ-ONLY LOOK AT THE WORK</span>
          <ChromeHeading as="h2" className="mt-2 text-4xl sm:text-5xl md:text-6xl">
            <span id="portfolio-query-heading">SELECT * FROM portfolio.</span>
          </ChromeHeading>
          <p>
            Explore the education, projects, skills, and milestones already
            listed here. This small in-memory console only accepts read-only
            queries.
          </p>
        </header>

        <div className="portfolio-query-terminal">
          <div className="portfolio-query-terminal-top">
            <div aria-hidden="true" className="portfolio-query-lights">
              <i />
              <i />
              <i />
            </div>
            <span>portfolio.db · in-memory · read-only</span>
            <span>{data.length} records</span>
          </div>

          <div className="portfolio-query-presets" role="group" aria-label="Query presets">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => execute(preset.query)}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <form
            className="portfolio-query-form"
            onSubmit={(event) => {
              event.preventDefault();
              execute();
            }}
          >
            <label htmlFor="portfolio-query-input">portfolio&gt;</label>
            <input
              id="portfolio-query-input"
              aria-label="Portfolio SQL query"
              spellCheck={false}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button type="submit">RUN</button>
          </form>

          <div
            className="portfolio-query-results"
            role="region"
            aria-label="Query results"
            aria-live="polite"
          >
            {error ? (
              <p className="portfolio-query-error">{error}</p>
            ) : (
              <>
                <div className="portfolio-query-table-wrap">
                  <table>
                    <thead>
                      <tr>
                        {result.columns.map((column) => (
                          <th key={column} scope="col">
                            {column}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {result.rows.map((row, index) => (
                        <tr key={`${String(row.title ?? row.count)}-${index}`}>
                          {result.columns.map((column) => (
                            <td key={column}>{row[column]}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="portfolio-query-status">{result.message}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
