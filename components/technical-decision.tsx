export function TechnicalDecision({ problem, decision, reason, tradeoff }: { problem: string; decision: string; reason: string; tradeoff: string }) {
  return (
    <div className="technical-decision" aria-label="Technical decision">
      <p className="decision-heading">Technical decision</p>
      <div className="decision-grid"><div><span>Problem</span><p>{problem}</p></div><div><span>Decision</span><p>{decision}</p></div><div><span>Reason</span><p>{reason}</p></div><div><span>Trade-off</span><p>{tradeoff}</p></div></div>
    </div>
  );
}
