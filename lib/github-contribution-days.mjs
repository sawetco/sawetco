function readAttribute(attributes, name) {
  const pattern = new RegExp(
    String.raw`(?:^|\s)${name}\s*=\s*(?:"([^"]*)"|'([^']*)')`,
  );
  const match = pattern.exec(attributes);
  return match?.[1] ?? match?.[2];
}

export function parseContributionDays(html) {
  const counts = new Map();
  for (const [, attributes, text] of html.matchAll(
    /<tool-tip\b([^>]*)>([^<]*)<\/tool-tip>/g,
  )) {
    const target = readAttribute(attributes, "for");
    if (!target?.startsWith("contribution-day-component-")) continue;

    const message = text.trim();
    const amount = /^(\d+(?:,\d{3})*) contributions? on /.exec(message)?.[1];
    if (message.startsWith("No contributions on ")) counts.set(target, 0);
    else if (amount) counts.set(target, Number(amount.replaceAll(",", "")));
  }

  const days = [];
  for (const [, attributes] of html.matchAll(/<td\b([^>]*)>/g)) {
    const id = readAttribute(attributes, "id");
    if (!id?.startsWith("contribution-day-component-")) continue;

    const date = readAttribute(attributes, "data-date");
    const level = readAttribute(attributes, "data-level");
    const count = counts.get(id);
    if (
      !date ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !level ||
      !/^[0-4]$/.test(level) ||
      count === undefined ||
      !Number.isSafeInteger(count)
    ) {
      throw new Error("Invalid GitHub contribution day");
    }

    days.push({ date, count, level: Number(level) });
  }
  return days.sort((first, second) => first.date.localeCompare(second.date));
}
