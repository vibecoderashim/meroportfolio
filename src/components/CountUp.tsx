interface CountUpProps {
  end: number;
  suffix?: string;
}

export default function CountUp({ end, suffix = "" }: CountUpProps) {
  return (
    <span className="tabular-nums">
      {end}
      {suffix}
    </span>
  );
}
