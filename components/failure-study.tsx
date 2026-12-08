export function FailureStudy({ items }: { items: { problem: string; cause: string; experiment: string }[] }) {
  return (
    <div className="failure-study" aria-label="Failure study">
      {items.map((item) => <div className="failure-item" key={item.problem}><span>Observed problem</span><h3>{item.problem}</h3><p><strong>Possible cause.</strong> {item.cause}</p><p><strong>Next experiment.</strong> {item.experiment}</p></div>)}
    </div>
  );
}
