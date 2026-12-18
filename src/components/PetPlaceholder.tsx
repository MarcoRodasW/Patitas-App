import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { pastel } from '@/theme';

export default function PetPlaceholder({ background = pastel.pink.background }: { background?: string }) {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 160 140" preserveAspectRatio="xMidYMid slice" accessible={false}>
      <Rect width="160" height="140" fill={background} />
      <Circle cx="79" cy="90" r="62" fill="#FFFAED" opacity={0.72} />
      <Path fill="#FFF" d="M24 20Q25 30 34 31Q25 32 24 42Q23 32 14 31Q23 30 24 20M106 15Q107 22 113 23Q107 24 106 31Q105 24 99 23Q105 22 106 15" />
      <Path fill="#E67771" d="M69 26C52 16 66 9 69 17C74 9 86 16 69 26" />

      <G>
        <Ellipse cx="58" cy="145" rx="37" ry="51" fill="#CE804A" />
        <Ellipse cx="61" cy="148" rx="22" ry="36" fill="#FFE8BE" />
        <Path d="M33 103Q56 115 86 104" stroke="#598C7C" strokeWidth="9" fill="none" />
        <Circle cx="61" cy="116" r="6" fill="#FCB838" />
        <Path fill="#EBA45B" d="M20 77C20 49 36 34 59 34S97 52 97 80Q97 106 61 108Q20 108 20 77" />
        <Path fill="#965036" d="M37 43C19 36 4 67 9 85C14 101 35 89 39 55Q40 46 37 43M79 42C90 36 106 52 108 73Q108 92 94 87Q86 83 79 42" />
        <Path fill="#FFEDCC" d="M55 34Q61 33 65 35L64 55Q64 69 76 77Q91 86 79 99Q61 114 42 99Q28 85 45 77Q57 70 55 34" />
        <G fill="#402B29">
          <Ellipse cx="44" cy="70" rx="3.6" ry="4.6" />
          <Ellipse cx="75" cy="70" rx="3.6" ry="4.6" />
          <Path d="M52 80Q52 75 60 75Q69 75 68 80Q60 92 52 80" />
        </G>
        <Path fill="#E68781" d="M54 89Q60 86 66 89L66 95C66 103 54 103 54 95Z" />
        <Path d="M60 83V87M49 87Q54 93 60 87Q66 93 71 87" stroke="#402B29" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </G>

      <G>
        <Ellipse cx="115" cy="146" rx="33" ry="37" fill="#807789" />
        <Ellipse cx="112" cy="150" rx="17" ry="30" fill="#FFF6E8" />
        <Path fill="#928B9F" d="M81 94L81 60Q81 54 86 57L104 70Q116 67 126 71L143 58Q148 55 148 62L147 96Q149 122 114 123Q77 122 81 94" />
        <Path fill="#F5B6AF" d="M86 65L97 74L86 80ZM143 66L133 75L143 81Z" />
        <Path fill="#FFF6E8" d="M114 79Q117 94 131 99Q145 105 135 116Q114 130 92 115Q83 105 98 99Q110 96 114 79" />
        <G stroke="#3A2A35" strokeWidth="2.4" fill="none" strokeLinecap="round">
          <Path d="M95 95Q99 89 104 95M123 95Q128 89 132 95M107 106Q111 110 114 105Q118 110 121 106" />
          <Path strokeWidth="1.5" d="M92 104L75 101M92 109L76 112M136 104L153 101M136 109L152 112" />
        </G>
        <Path fill="#AD5359" d="M109 101Q114 98 119 101L114 106Z" />
      </G>
    </Svg>
  );
}
