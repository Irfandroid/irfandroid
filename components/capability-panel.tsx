import { capabilityGroups } from "@/data/skills";

export function CapabilityPanel() {
  return (
    <div className="capability-panel" id="skills">
      <div className="capability-heading">
        <h3>Skills / stack</h3>
        <p>Tools and methods I use to turn technical ideas into inspectable systems.</p>
      </div>
      <div className="capability-groups">
        {Object.entries(capabilityGroups).map(([group, items]) => (
          <div className="capability-group" key={group}>
            <h4>{group}</h4>
            <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
      </div>
    </div>
  );
}
