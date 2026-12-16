const officialBootcampPage = "https://content.cfan.org/bootcamp/";

export function EvangelismBootcampLink({ label = "Evangelism Bootcamp" }: { label?: string }) {
  return (
    <a href={officialBootcampPage} lang="en" style={{ textDecoration: "underline", textUnderlineOffset: ".18em" }}>
      {label}
    </a>
  );
}

export function EvangelismBootcampText({ text }: { text: string }) {
  return text.split(/(\b(?:Evangelism Bootcamp|Bootcamp)\b)/gi).map((part, index) =>
    index % 2 ? <EvangelismBootcampLink key={index} label={part} /> : part,
  );
}
