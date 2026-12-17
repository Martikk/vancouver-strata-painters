/**
 * The hero picture: one room painted by a roller, in the same drawing
 * language as the building in the Process stage. CSS only — transforms
 * and opacity on a 12 s loop (see .room in globals.css). With reduced
 * motion, or before the styles animate, it is the finished room.
 */
export default function RoomLoop() {
  return (
    <div
      className="room"
      role="img"
      aria-label="Animation: a roller paints the wall of an apartment in five passes, then the lamp comes on"
    >
      <div className="room-wall">
        <div className="room-fresh">
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={`room-band room-band-${i}`} />
          ))}
        </div>
        <span className="room-glow room-late" />
        <span className="room-cord" />
        <span className="room-shade" />
        <span className="room-window">
          <span className="room-tape room-early" />
        </span>
        <span className="room-art room-late" />
        <span className="room-door">
          <span className="room-knob" />
          <span className="room-tape room-early" />
        </span>
        <span className="room-skirting" />
        <span className="room-track">
          <span className="room-carriage">
            <span className="room-roller" />
            <span className="room-handle" />
          </span>
        </span>
      </div>
      <div className="room-floor">
        <span className="room-cloth room-early" />
      </div>
    </div>
  );
}
