function escapeCsv(value) {
  const text = value === null || value === undefined ? "" : String(value);
  return `"${text.replaceAll('"', '""')}"`;
}

export function downloadCsv(filename, rows, columns) {
  const header = columns.map(column => escapeCsv(column.label)).join(",");
  const body = rows.map(row =>
    columns.map(column => escapeCsv(row[column.key])).join(",")
  );

  const csv = [header, ...body].join("\n");
  const blob = new Blob([`\uFEFF${csv}`], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}
