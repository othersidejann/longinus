import Papa from "papaparse";

export interface FeedEntryCSVRow {
  sourceType: string;
  title: string;
  summary: string;
  originalContent: string;
  originalUrl?: string;
  timestamp: string; // ISO 8601
  tags?: string; // comma-separated
}

export interface SparkCSVRow {
  type: string; // note, todo, journal, reminder
  title: string;
  content: string;
  status?: string;
  dueDate?: string; // ISO 8601
  tags?: string; // comma-separated
  createdAt?: string; // ISO 8601
}

export function parseFeedCSV(csvText: string): {
  data: FeedEntryCSVRow[];
  errors: string[];
} {
  const result = Papa.parse<FeedEntryCSVRow>(csvText, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (h: string) => h.trim(),
  });

  const errors: string[] = [];
  const data: FeedEntryCSVRow[] = [];

  for (let i = 0; i < result.data.length; i++) {
    const row = result.data[i];
    if (!row.sourceType || !row.title || !row.summary) {
      errors.push(
        `Row ${i + 1}: Missing required fields (sourceType, title, summary)`,
      );
      continue;
    }
    if (row.timestamp && isNaN(Date.parse(row.timestamp))) {
      errors.push(`Row ${i + 1}: Invalid timestamp format`);
      continue;
    }
    data.push(row);
  }

  for (const err of result.errors) {
    errors.push(`Parse error at row ${(err.row ?? 0) + 1}: ${err.message}`);
  }

  return { data, errors };
}

export function parseSparkCSV(csvText: string): {
  data: SparkCSVRow[];
  errors: string[];
} {
  const result = Papa.parse<SparkCSVRow>(csvText, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (h: string) => h.trim(),
  });

  const errors: string[] = [];
  const data: SparkCSVRow[] = [];

  const validTypes = ["note", "todo", "journal", "reminder"];

  for (let i = 0; i < result.data.length; i++) {
    const row = result.data[i];
    if (!row.type || !row.title) {
      errors.push(`Row ${i + 1}: Missing required fields (type, title)`);
      continue;
    }
    if (!validTypes.includes(row.type)) {
      errors.push(
        `Row ${i + 1}: Invalid type "${row.type}" (must be note, todo, journal, or reminder)`,
      );
      continue;
    }
    data.push(row);
  }

  for (const err of result.errors) {
    errors.push(`Parse error at row ${(err.row ?? 0) + 1}: ${err.message}`);
  }

  return { data, errors };
}
