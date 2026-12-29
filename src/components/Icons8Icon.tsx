export type DhonveliIconName =
  | 'bed'
  | 'beach'
  | 'airplane'
  | 'restaurant'
  | 'calendar'
  | 'whatsapp'
  | 'mail';

const ICON_IDS: Record<DhonveliIconName, string> = {
  bed: '561',
  beach: '3493',
  airplane: '2320',
  restaurant: '611',
  calendar: '23',
  whatsapp: '16712',
  mail: '53388',
};

interface Icons8IconProps {
  name: DhonveliIconName;
  color?: string;
  size?: number;
  className?: string;
}

export function Icons8Icon({
  name,
  color = '141816',
  size = 18,
  className = '',
}: Icons8IconProps) {
  const hex = color.replace('#', '');
  return (
    <img
      src={`https://img.icons8.com/?id=${ICON_IDS[name]}&format=png&size=48&color=${hex}`}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={`inline-block shrink-0 object-contain ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
