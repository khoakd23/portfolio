import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import type { ProjectChart, SeriesColor } from "../data/projectDetails";

type Translate = (text: string) => string;

/** Tách **in đậm** thành <strong>. */
export const rich = (text: string): ReactNode =>
  text
    .split("**")
    .map((part, index) =>
      index % 2 ? <strong key={index}>{part}</strong> : part,
    );

const seriesVar = (color: SeriesColor = 0) =>
  color === "muted" ? "var(--pd-muted)" : `var(--pd-s${color})`;

/** Thêm class "is-in" khi phần tử xuất hiện trên màn hình để chạy hiệu ứng vẽ biểu đồ. */
const useInView = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, inView] as const;
};

const pct = (value: number, max: number) =>
  `${Math.max(0, Math.min(100, (value / max) * 100))}%`;

const formatVi = (value: number) => value.toLocaleString("vi-VN");

const Figure = ({
  title,
  subtitle,
  note,
  t,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  note?: string;
  t: Translate;
  children: ReactNode;
  className?: string;
}) => {
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <figure
      ref={ref}
      className={`pd-fig pd-chart ${className} ${inView ? "is-in" : ""}`}
    >
      <h3 className="pd-fig-title">{t(title)}</h3>
      {subtitle && <p className="pd-fig-subtitle">{t(subtitle)}</p>}
      {children}
      {note && <figcaption className="pd-note">{rich(t(note))}</figcaption>}
    </figure>
  );
};

const Legend = ({
  items,
  t,
}: {
  items: { name: string; color: SeriesColor }[];
  t: Translate;
}) => (
  <ul className="pd-legend">
    {items.map((item) => (
      <li key={item.name}>
        <i style={{ background: seriesVar(item.color) }} />
        {t(item.name)}
      </li>
    ))}
  </ul>
);

const SrTable = ({
  head,
  rows,
}: {
  head: string[];
  rows: (string | number)[][];
}) => (
  <table className="pd-sr">
    <thead>
      <tr>
        {head.map((cell) => (
          <th key={cell}>{cell}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map((row, i) => (
        <tr key={i}>
          {row.map((cell, j) => (
            <td key={j}>{cell}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

/* ---------- horizontal bars ---------- */
const BarRows = ({
  rows,
  max,
  t,
}: {
  rows: {
    label: string;
    value: number;
    display: string;
    color?: SeriesColor;
    detail?: string;
  }[];
  max: number;
  t: Translate;
}) => (
  <div className="pd-bars" aria-hidden="true">
    {rows.map((row, index) => (
      <div className="pd-bar-row" key={row.label}>
        <span className="pd-bar-label">{t(row.label)}</span>
        <div className="pd-bar-track">
          <div
            className="pd-bar-fill"
            tabIndex={0}
            data-tip={`${t(row.label)}: ${row.display}${row.detail ? ` ${t(row.detail)}` : ""}`}
            style={
              {
                "--w": pct(row.value, max),
                "--d": `${index * 90}ms`,
                background: seriesVar(row.color),
              } as CSSProperties
            }
          />
          <span
            className="pd-bar-value"
            style={{ "--w": pct(row.value, max) } as CSSProperties}
          >
            {row.display}
          </span>
        </div>
      </div>
    ))}
  </div>
);

/* ---------- charts ---------- */
const ChartView = ({ chart, t }: { chart: ProjectChart; t: Translate }) => {
  switch (chart.kind) {
    case "segmented": {
      const total = chart.parts.reduce((sum, part) => sum + part.value, 0);
      return (
        <Figure title={chart.title} note={chart.note} t={t}>
          <div className="pd-hero-number">{t(chart.hero)}</div>
          <div
            className="pd-segmented"
            role="img"
            aria-label={chart.parts
              .map((p) => `${t(p.label)} ${p.display}`)
              .join(", ")}
          >
            {chart.parts.map((part, index) => (
              <div
                key={part.label}
                className="pd-segment"
                tabIndex={0}
                data-tip={`${t(part.label)}: ${part.display}`}
                style={
                  {
                    flexGrow: part.value / total,
                    background: seriesVar(part.color),
                    "--d": `${index * 120}ms`,
                  } as CSSProperties
                }
              >
                <span>{part.display}</span>
              </div>
            ))}
          </div>
          <Legend
            items={chart.parts.map((p) => ({ name: p.label, color: p.color }))}
            t={t}
          />
        </Figure>
      );
    }

    case "meter":
      return (
        <Figure title={chart.title} note={chart.note} t={t}>
          <div className="pd-hero-number">{chart.display}</div>
          <div
            className="pd-meter"
            role="meter"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={chart.value}
            aria-label={t(chart.title)}
          >
            <div
              className="pd-meter-fill"
              style={{ "--w": `${chart.value}%` } as CSSProperties}
            />
          </div>
          <div className="pd-meter-scale">
            <span>0%</span>
            <span>
              {t("đã xử lý")} {chart.display}
            </span>
            <span>100%</span>
          </div>
          {chart.body && <p className="pd-fig-body">{rich(t(chart.body))}</p>}
        </Figure>
      );

    case "bars": {
      const max =
        chart.max ?? Math.max(...chart.rows.map((row) => row.value)) * 1.08;
      return (
        <Figure
          title={chart.title}
          subtitle={chart.subtitle}
          note={chart.note}
          t={t}
        >
          <BarRows rows={chart.rows} max={max} t={t} />
          <SrTable
            head={[t("Hạng mục"), t("Giá trị")]}
            rows={chart.rows.map((r) => [t(r.label), r.display])}
          />
          {chart.caption && (
            <p className="pd-fig-body">{rich(t(chart.caption))}</p>
          )}
        </Figure>
      );
    }

    case "grouped":
      return (
        <Figure
          title={chart.title}
          subtitle={chart.subtitle}
          note={chart.note}
          t={t}
        >
          <Legend items={chart.series} t={t} />
          <div className="pd-grouped" aria-hidden="true">
            {chart.rows.map((row, rowIndex) => (
              <div className="pd-bar-row" key={row.label}>
                <span className="pd-bar-label">{t(row.label)}</span>
                <div className="pd-group">
                  {row.values.map((value, i) => {
                    const display = `${String(value).replace(".", ",")}${chart.unit}`;
                    return (
                      <div className="pd-bar-track pd-bar-track--thin" key={i}>
                        <div
                          className="pd-bar-fill"
                          tabIndex={0}
                          data-tip={`${t(row.label)} · ${t(chart.series[i].name)}: ${display}`}
                          style={
                            {
                              "--w": pct(value, chart.max),
                              "--d": `${rowIndex * 90 + i * 40}ms`,
                              background: seriesVar(chart.series[i].color),
                            } as CSSProperties
                          }
                        />
                        <span
                          className="pd-bar-value"
                          style={
                            { "--w": pct(value, chart.max) } as CSSProperties
                          }
                        >
                          {display}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <SrTable
            head={[t("Định dạng"), ...chart.series.map((s) => t(s.name))]}
            rows={chart.rows.map((r) => [
              t(r.label),
              ...r.values.map((v) => `${v}${chart.unit}`),
            ])}
          />
        </Figure>
      );

    case "stacked": {
      const top = Math.max(...chart.columns.map((c) => c.total));
      const step = 1000;
      const axisMax = Math.ceil((top * 1.05) / step) * step;
      const ticks = Array.from(
        { length: axisMax / step + 1 },
        (_, i) => i * step,
      );
      return (
        <Figure title={chart.title} note={chart.note} t={t}>
          <Legend items={chart.series} t={t} />
          <div className="pd-stacked" aria-hidden="true">
            <div className="pd-stacked-grid">
              {ticks.map((tick) => (
                <div
                  key={tick}
                  className="pd-gridline"
                  style={{ bottom: pct(tick, axisMax) }}
                >
                  <span>{formatVi(tick)}</span>
                </div>
              ))}
            </div>
            <div className="pd-stacked-cols">
              {chart.columns.map((column, colIndex) => (
                <div className="pd-stacked-col" key={column.label}>
                  <div
                    className="pd-stacked-bar"
                    style={{
                      height: `calc((100% - 46px) * ${column.total / axisMax})`,
                    }}
                  >
                    <span className="pd-stacked-total">
                      {formatVi(column.total)}
                    </span>
                    {[...column.values].reverse().map((value, revIndex) => {
                      const i = column.values.length - 1 - revIndex;
                      return (
                        <div
                          key={i}
                          className="pd-stacked-seg"
                          tabIndex={0}
                          data-tip={`${t(column.label)} · ${t(chart.series[i].name)}: ${formatVi(value)} lead`}
                          style={
                            {
                              flexGrow: value,
                              background: seriesVar(chart.series[i].color),
                              "--d": `${colIndex * 140 + i * 80}ms`,
                            } as CSSProperties
                          }
                        >
                          <span>{formatVi(value)}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="pd-stacked-label">
                    <b>{t(column.label)}</b>
                    {column.caption && <span>{t(column.caption)}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <SrTable
            head={[
              t("Tháng"),
              ...chart.series.map((s) => t(s.name)),
              t("Tổng lead"),
            ]}
            rows={chart.columns.map((c) => [
              t(c.label),
              ...c.values.map(formatVi),
              formatVi(c.total),
            ])}
          />
        </Figure>
      );
    }

    case "range": {
      const ticks = [0, 100000, 200000, 300000, 400000, 500000].filter(
        (tick) => tick <= chart.max,
      );
      const k = (value: number) => `${value / 1000}k`;
      return (
        <Figure title={chart.title} note={chart.note} t={t}>
          <Legend
            items={[
              { name: chart.before, color: "muted" },
              { name: chart.after, color: 0 },
            ]}
            t={t}
          />
          <div className="pd-range" aria-hidden="true">
            {chart.rows.map((row, rowIndex) => (
              <div className="pd-range-row" key={row.label}>
                <div className="pd-range-label">{t(row.label)}</div>
                <div className="pd-range-plot">
                  {ticks.map((tick) => (
                    <i
                      key={tick}
                      className="pd-range-grid"
                      style={{ left: pct(tick, chart.max) }}
                    />
                  ))}
                  {(["before", "after"] as const).map((key, lane) => {
                    const [a, b] = row[key];
                    const label = `${k(a)}–${k(b)}`;
                    return (
                      <div
                        key={key}
                        className={`pd-range-bar pd-range-bar--${key} ${(b - a) / chart.max < 0.12 ? "is-narrow" : ""}`}
                        tabIndex={0}
                        data-tip={`${t(row.label)} · ${t(lane ? chart.after : chart.before)}: ${label} đ`}
                        style={
                          {
                            left: pct(a, chart.max),
                            width: pct(b - a, chart.max),
                            "--d": `${rowIndex * 160 + lane * 120}ms`,
                          } as CSSProperties
                        }
                      >
                        <span>{label}</span>
                      </div>
                    );
                  })}
                  {row.reference && (
                    <div
                      className="pd-range-ref"
                      style={{ left: pct(row.reference.value, chart.max) }}
                    >
                      <span>{t(row.reference.label)}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div className="pd-range-axis">
              {ticks.map((tick) => (
                <span key={tick} style={{ left: pct(tick, chart.max) }}>
                  {tick ? k(tick) : "0"}
                </span>
              ))}
            </div>
          </div>
          <SrTable
            head={[t("Chỉ số"), t(chart.before), t(chart.after)]}
            rows={chart.rows.map((r) => [
              t(r.label),
              `${k(r.before[0])}–${k(r.before[1])}`,
              `${k(r.after[0])}–${k(r.after[1])}`,
            ])}
          />
        </Figure>
      );
    }

    case "delta":
      return (
        <Figure
          title={chart.title}
          note={chart.note}
          t={t}
          className="pd-chart--wide"
        >
          <div className="pd-delta-layout">
            <div
              className="pd-delta-grid"
              style={{ "--cols": Math.min(chart.items.length, 3) } as CSSProperties}
            >
              {chart.items.map((item) => (
                <div className="pd-delta" key={item.label}>
                  <div className="pd-delta-label">{t(item.label)}</div>
                  <div className="pd-delta-value">
                    {item.from && (
                      <>
                        <span className="pd-delta-from">{item.from}</span>
                        <span aria-hidden="true">→</span>
                      </>
                    )}
                    <span>{item.to}</span>
                  </div>
                  <div className={`pd-delta-change is-${item.tone}`}>
                    <span aria-hidden="true">
                      {item.change.startsWith("−") ? "▼" : "▲"}
                    </span>
                    {item.change}
                    <em>
                      {item.tone === "good"
                        ? t("tích cực")
                        : item.tone === "bad"
                          ? t("cần theo dõi")
                          : t("đầu tư")}
                    </em>
                  </div>
                </div>
              ))}
            </div>
            {chart.bars && (
              <div className="pd-delta-bars">
                <p className="pd-fig-subtitle">{t(chart.bars.title)}</p>
                <BarRows rows={chart.bars.rows} max={chart.bars.max} t={t} />
                <SrTable
                  head={[t("Hạng mục"), t("Tăng trưởng")]}
                  rows={chart.bars.rows.map((r) => [t(r.label), r.display])}
                />
                {chart.bars.caption && (
                  <p className="pd-fig-body">{rich(t(chart.bars.caption))}</p>
                )}
              </div>
            )}
          </div>
        </Figure>
      );

    case "calendar":
      return (
        <Figure title={chart.title} note={chart.note} t={t}>
          <div className="pd-calendar" aria-hidden="true">
            <div className="pd-calendar-labels">
              {chart.highlights.map((h) => (
                <span
                  key={h.label}
                  style={{
                    left: pct(h.from - 1, chart.days),
                    width: pct(h.to - h.from + 1, chart.days),
                  }}
                >
                  {t(h.label)}
                </span>
              ))}
            </div>
            <div
              className="pd-calendar-days"
              style={{
                gridTemplateColumns: `repeat(${chart.days}, minmax(0, 1fr))`,
              }}
            >
              {Array.from({ length: chart.days }, (_, i) => {
                const day = i + 1;
                const peak = chart.highlights.find(
                  (h) => day >= h.from && day <= h.to,
                );
                return (
                  <i
                    key={day}
                    className={peak ? "is-peak" : ""}
                    style={{ "--d": `${i * 18}ms` } as CSSProperties}
                    {...(peak
                      ? {
                          tabIndex: 0,
                          "data-tip": `${day}/4 · ${t(peak.label)}`,
                        }
                      : {})}
                  />
                );
              })}
            </div>
            <div className="pd-calendar-ticks">
              {chart.ticks.map((tick) => (
                <span
                  key={tick.day}
                  style={{ left: pct(tick.day - 0.5, chart.days) }}
                >
                  {tick.label}
                </span>
              ))}
            </div>
          </div>
          <p className="pd-sr">
            {chart.highlights.map((h) => t(h.label)).join("; ")}
          </p>
          {chart.steps && (
            <ol className="pd-steps">
              {chart.steps.map((step) => (
                <li key={step.title}>
                  <b>{t(step.title)}</b>
                  <span>{t(step.text)}</span>
                </li>
              ))}
            </ol>
          )}
        </Figure>
      );

    case "funnel":
      return (
        <Figure
          title={chart.title}
          note={chart.note}
          t={t}
          className="pd-chart--wide"
        >
          <ol className="pd-funnel">
            {chart.stages.map((stage, index) => (
              <li
                key={stage.stage}
                className={stage.emphasis ? "is-emphasis" : ""}
                style={
                  { "--d": `${index * 140}ms`, "--i": index } as CSSProperties
                }
              >
                <span className="pd-funnel-node" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="pd-funnel-band" aria-hidden="true" />
                <div className="pd-funnel-stage">{t(stage.stage)}</div>
                <div className="pd-funnel-value">{t(stage.value)}</div>
                <div className="pd-funnel-text">{t(stage.text)}</div>
              </li>
            ))}
          </ol>
          <p className="pd-fig-body pd-fig-body--muted">
            {t(
              "Các tầng minh hoạ thứ tự trong phễu, không theo tỷ lệ số liệu.",
            )}
          </p>
        </Figure>
      );
  }
};

export default ChartView;
