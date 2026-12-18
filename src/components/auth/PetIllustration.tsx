import Svg, { Circle, Defs, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

export default function PetIllustration() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 340 156" preserveAspectRatio="xMidYMid slice" accessible={false}>
      <Defs>
        <LinearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
          <Stop stopColor="#FFF1CE" />
          <Stop offset="1" stopColor="#FFD3AE" />
        </LinearGradient>
      </Defs>
      <Rect width="340" height="156" fill="url(#sky)" />
      <Circle cx="178" cy="81" r="65" fill="#FFFAE9" />
      <Path fill="#F8BF80" d="M0 97Q55 74 135 116T340 83V156H0Z" />
      <Path fill="#EB996A" d="M0 110Q63 91 143 120T340 106V156H0Z" />
      <Path fill="#FFE6B9" d="M0 144Q178 105 340 146V156H0Z" />
      <G fill="#A5593C">
        <Path d="M93 130Q58 139 46 109C42 99 48 96 54 104Q69 121 94 113Z" />
        <Path d="M89 133C72 118 84 95 101 81Q115 69 116 51C117 31 141 26 153 39L160 49L178 54Q181 69 163 71L150 72Q148 88 142 94L144 124Q155 124 154 133H134L128 102L126 124Q138 124 136 133Z" />
      </G>
      <Path fill="#6A382E" d="M131 40C117 30 100 53 105 71C109 85 126 76 130 64Q135 48 131 40M171 52Q181 51 179 56L176 60Q170 59 171 52" />
      <Circle cx="150" cy="49" r="2.5" fill="#39251F" />
      <Path stroke="#FFE398" strokeWidth="5" d="M113 69L149 80" />
      <Circle cx="145" cy="87" r="4" fill="#F5A623" />
      <Path d="M240 129Q277 136 272 110C269 94 283 90 289 100" fill="none" stroke="#493442" strokeWidth="9" strokeLinecap="round" />
      <Path fill="#493442" d="M190 133Q188 126 198 124L197 91Q198 84 194 79L185 74Q181 70 190 67L195 57L194 42L209 53L225 46L222 64Q220 79 228 88C251 102 261 124 244 133H214L210 102L211 133Z" />
      <Path fill="#E58B83" d="M199 50L205 55L199 57Z" />
      <Path d="M195 66Q199 69 202 64M192 73L176 76M193 76L181 82" fill="none" stroke="#493442" strokeWidth="1.5" strokeLinecap="round" />
      <Path d="M196 65Q199 68 202 64" stroke="#FFE6B9" strokeWidth="1.6" fill="none" />
      <Path d="M198 84L222 80" stroke="#B0C99E" strokeWidth="4" />
      <Path fill="#E27668" d="M181 42C159 29 178 19 181 29C187 19 201 30 181 42" />
      <Path fill="#FFF9E5" d="M54 47Q55 57 64 58Q55 59 54 69Q53 59 44 58Q53 57 54 47M275 30Q276 43 287 44Q276 45 275 58Q274 45 263 44Q274 43 275 30" />
      <Circle cx="68" cy="35" r="3" fill="#FFF9E5" />
      <Circle cx="292" cy="66" r="3" fill="#FFF9E5" />
    </Svg>
  );
}
