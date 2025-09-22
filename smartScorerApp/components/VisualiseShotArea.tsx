// import { Text, View } from "react-native"

// export default function VisualiseShotArea () {
//     return (
//         <View>
//             <Text>
//                 VisualiseShotArea
//             </Text>
//         </View>
//     )
// }

import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, StyleSheet, View } from "react-native";
import { Text, useTheme } from "react-native-paper";
import Svg, { Circle, G, Line, Marker, Path } from "react-native-svg";
// import Svg, { Circle, G, Line, Path } from "react-native-svg";

const center = { x: 160.755, y: 160.332 };

const AnimatedG = Animated.createAnimatedComponent(G);

const VisualiseShotArea = ({ shots = [], strokeWidth = 2, legendOn = false }) => {

  let id = Math.random();

  const getLineStyle = (shot: any) => {
    if (shot?.isWicket) return { stroke: "#930000", zIndex: 4 };
    else if (shot?.isSix) return { stroke: "#FF9800", zIndex: 3 };
    else if (shot?.isFour) return { stroke: "#0088EA", zIndex: 2 };
    else return { stroke: "#E3F4F4", zIndex: 1 };
  };

  const theme = useTheme();
  const { width } = Dimensions.get("window");
  //   const size = width * 0.9; // Adjust as needed
  const size = width * 0.75; // Adjust as needed

  const getStrokeColor = (shot) => {
    if (shot?.isWicket) return "#930000";
    if (shot?.isSix) return "#FF9800";
    if (shot?.isFour) return "#0088EA";
    return "#E3F4F4";
  };

  const scaleAnim = useRef(new Animated.Value(1)).current;
  const hueAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.timing(hueAnim, {
        toValue: 360,
        duration: 8000,
        useNativeDriver: false,
      })
    ).start();
  }, []);

  // Interpolate fill or stroke color using hue rotation
  const animatedFill = hueAnim.interpolate({
    inputRange: [0, 360],
    outputRange: ["hsl(0, 100%, 50%)", "hsl(360, 100%, 50%)"],
  });

  const centerX = -150;
  const centerY = 10;

  return (
    <View style={styles.container}>
      {legendOn && (
        <View style={styles.legend}>
          <LegendItem label="Runs" color="#E3F4F4" />
          <LegendItem label="Fours" color="#0088EA" />
          <LegendItem label="Sixes" color="#FF9800" />
          <LegendItem label="Wickets" color="#930000" />
        </View>
      )}
      {/* <Svg height={size} width={size} viewBox="0 0 321 321"> */}
      <Svg height={size} width={size} viewBox="0 0 321 321">
        {/* Outer Ground Circle */}
        <Circle cx={center.x} cy={center.y} r={157} fill="#699A09" stroke="#920000" strokeWidth="6" />

        {/* Pitch */}
        <Path d="M175.739 135.793H146.888V186.596H175.739V135.793Z" fill="#E2C891" />

        {/* Inner Circle */}
        <Path
          d="M107.591 161.654C107.591 132.198 131.469 108.32 160.924 108.32C190.38 108.32 214.257 132.198 214.257 161.654C214.257 191.109 190.38 214.987 160.924 214.987C131.469 214.987 107.591 191.109 107.591 161.654ZM160.924 111.367C133.151 111.367 110.637 133.881 110.637 161.654C110.637 189.427 133.151 211.94 160.924 211.94C188.697 211.94 211.211 189.427 211.211 161.654C211.211 133.881 188.697 111.367 160.924 111.367Z"
          fill="white"
        />

        {/* Outer Boundary */}
        <Path
          d="M161.313 23.2667C87.5186 23.2667 27.6873 84.6283 27.6873 160.332C27.6873 236.035 87.5186 297.397 161.313 297.397C235.108 297.397 294.939 236.035 294.939 160.332C294.939 84.6283 235.108 23.2667 161.313 23.2667ZM24.8184 160.332C24.8184 83.0151 85.9268 20.332 161.313 20.332C236.7 20.332 297.808 83.0151 297.808 160.332C297.808 237.649 236.7 300.332 161.313 300.332C85.9268 300.332 24.8184 237.649 24.8184 160.332Z"
          fill="white"
        />

        {shots.length == 1 && shots[0].isSix && (
          <G id="Six" className="pulse">
            <Path
              id="Vector"
              d="M187.09 81.0026C187.09 87.01 182.221 91.8789 176.214 91.8789H147.967C141.959 91.8789 137.09 87.01 137.09 81.0026V52.7552C137.09 46.7478 141.959 41.8789 147.967 41.8789H176.214C182.221 41.8789 187.09 46.7478 187.09 52.7552V81.0026Z"
              fill="#EF4323"
            />
            <Path
              id="Vector_2"
              d="M171.035 64.3899C169.266 62.5627 167.073 61.6355 164.516 61.6355C163.198 61.6355 162.01 61.8747 160.985 62.347C160.589 62.5316 160.206 62.7461 159.842 62.9887C160.074 61.2693 160.34 60.4672 160.549 60.0928C161.189 58.9273 161.958 58.7922 162.48 58.7922C162.901 58.7922 163.224 58.9119 163.499 59.1684C163.703 59.3587 163.986 59.7956 164.174 60.798C164.217 61.0245 164.344 61.2263 164.53 61.3624C164.716 61.4984 164.947 61.5585 165.176 61.5303L172.345 60.6448C172.476 60.6287 172.601 60.5842 172.713 60.5146C172.825 60.4449 172.92 60.3517 172.992 60.2414C173.065 60.1312 173.112 60.0065 173.131 59.8761C173.15 59.7457 173.14 59.6128 173.103 59.4865C172.655 57.9774 171.986 56.6976 171.116 55.6843C170.233 54.6565 169.111 53.8662 167.781 53.336C166.463 52.8103 164.752 52.5547 162.551 52.5547C158.807 52.5547 155.823 53.7538 153.683 56.1194C151.566 58.4578 150.492 62.1258 150.492 67.021C150.492 70.3428 150.996 73.0691 151.989 75.1247C153.005 77.2266 154.395 78.7864 156.122 79.7598C157.821 80.7188 160.074 81.2046 162.816 81.2046C165.109 81.2046 167.061 80.8058 168.616 80.0182C170.191 79.2266 171.494 77.9828 172.358 76.4462C173.241 74.8982 173.689 73.1679 173.689 71.3063C173.689 68.5374 172.796 66.2107 171.035 64.3899ZM164.315 74.1214C163.847 74.6498 163.309 74.8954 162.621 74.8954C161.859 74.8954 161.229 74.6045 160.696 74.0045C160.143 73.3827 159.863 72.4746 159.863 71.3054C159.863 70.1643 160.126 69.2978 160.645 68.7295C161.148 68.1784 161.754 67.9102 162.497 67.9102C163.216 67.9102 163.78 68.1757 164.271 68.7458C164.783 69.3404 165.043 70.2676 165.043 71.5002C165.043 72.6939 164.798 73.5758 164.315 74.1214Z"
              fill="#EDEDED"
            />
          </G>
        )}

        {shots.length == 1 && shots[0].isFour && (
          // <G id="Four" className="pulse">
          <AnimatedG
            id="Six"
            style={{
              transform: [
                { translateX: -centerX },
                { translateY: -centerY },
                { scale: scaleAnim },
                { translateX: centerX },
                { translateY: centerY },
              ],
            }}
          >
            <Path
              id="Vector_3"
              d="M187.09 81.0026C187.09 87.01 182.221 91.8789 176.214 91.8789H147.966C141.959 91.8789 137.09 87.01 137.09 81.0026V52.7552C137.09 46.7478 141.959 41.8789 147.966 41.8789H176.214C182.221 41.8789 187.09 46.7478 187.09 52.7552V81.0026Z"
              fill="#EF4323"
            />
            <Path
              id="Vector_4"
              d="M173.428 68.7274H171.077V53.6837C171.077 53.4433 170.982 53.2128 170.812 53.0428C170.642 52.8728 170.411 52.7773 170.171 52.7773H163.886C163.619 52.7773 163.365 52.8952 163.192 53.1L150.058 68.7138C149.921 68.8769 149.846 69.0836 149.846 69.2975V75.2278C149.846 75.4681 149.941 75.6987 150.111 75.8687C150.281 76.0386 150.512 76.1341 150.752 76.1341H162.981V80.0786C162.981 80.319 163.076 80.5495 163.246 80.7195C163.416 80.8894 163.647 80.9849 163.887 80.9849H170.172C170.412 80.9849 170.643 80.8894 170.813 80.7195C170.982 80.5495 171.078 80.319 171.078 80.0786V76.1341H173.429C173.669 76.1341 173.9 76.0386 174.07 75.8687C174.24 75.6987 174.335 75.4681 174.335 75.2278V69.6337C174.335 69.1334 173.929 68.7274 173.428 68.7274ZM162.98 68.7274H158.906L162.98 63.9328V68.7274Z"
              fill="#EDEDED"
            />
          </AnimatedG>
          // </G>
        )}

        {shots.length == 1 && shots[0].isWicket && (
          <G id="OUT" className="pulse">
            <Path
              id="Vector_5"
              d="M202.51 81.0026C202.51 87.01 194.638 91.8789 184.925 91.8789H139.255C129.542 91.8789 121.67 87.01 121.67 81.0026V52.7552C121.67 46.7478 129.542 41.8789 139.255 41.8789H184.925C194.638 41.8789 202.51 46.7478 202.51 52.7552V81.0026Z"
              fill="#EF4323"
            />
            <G id="OUT_2">
              <Path
                d="M151.992 66.8776C151.992 69.1555 151.549 71.077 150.663 72.6423C149.777 74.2008 148.581 75.3831 147.076 76.189C145.571 76.9883 143.892 77.3879 142.041 77.3879C140.176 77.3879 138.491 76.985 136.985 76.179C135.487 75.3664 134.294 74.1809 133.409 72.6223C132.529 71.0571 132.09 69.1421 132.09 66.8776C132.09 64.5996 132.529 62.6814 133.409 61.1228C134.294 59.5576 135.487 58.3753 136.985 57.5761C138.491 56.7702 140.176 56.3672 142.041 56.3672C143.892 56.3672 145.571 56.7702 147.076 57.5761C148.581 58.3753 149.777 59.5576 150.663 61.1228C151.549 62.6814 151.992 64.5996 151.992 66.8776ZM146.277 66.8776C146.277 65.652 146.114 64.6196 145.787 63.7804C145.468 62.9345 144.991 62.2951 144.359 61.8622C143.733 61.4226 142.96 61.2028 142.041 61.2028C141.122 61.2028 140.346 61.4226 139.713 61.8622C139.087 62.2951 138.611 62.9345 138.284 63.7804C137.964 64.6196 137.805 65.652 137.805 66.8776C137.805 68.1031 137.964 69.1388 138.284 69.9847C138.611 70.8239 139.087 71.4634 139.713 71.9029C140.346 72.3359 141.122 72.5524 142.041 72.5524C142.96 72.5524 143.733 72.3359 144.359 71.9029C144.991 71.4634 145.468 70.8239 145.787 69.9847C146.114 69.1388 146.277 68.1031 146.277 66.8776Z"
                fill="white"
              />
              <Path
                d="M166.671 56.6469H172.226V69.7549C172.226 71.3135 171.853 72.6623 171.107 73.8012C170.367 74.9335 169.335 75.8094 168.009 76.4288C166.684 77.0416 165.145 77.348 163.394 77.348C161.629 77.348 160.083 77.0416 158.758 76.4288C157.432 75.8094 156.4 74.9335 155.661 73.8012C154.928 72.6623 154.562 71.3135 154.562 69.7549V56.6469H160.117V69.2754C160.117 69.9081 160.257 70.4743 160.536 70.9738C160.816 71.4667 161.202 71.853 161.695 72.1327C162.195 72.4125 162.761 72.5524 163.394 72.5524C164.033 72.5524 164.599 72.4125 165.092 72.1327C165.585 71.853 165.971 71.4667 166.251 70.9738C166.531 70.4743 166.671 69.9081 166.671 69.2754V56.6469Z"
                fill="white"
              />
              <Path
                d="M174.306 61.1228V56.6469H192.09V61.1228H185.935V77.1082H180.461V61.1228H174.306Z"
                fill="white"
              />
            </G>
          </G>
        )}

        {/* {shots.length == 1 && shots[0]?.location?.x && (
          <>
            <Marker
              id={`${id}`}
              viewBox="0 0 10 10"
              refX="1"
              refY="5"
              markerUnits="strokeWidth"
              markerWidth="5"
              markerHeight="5"
              orient="auto"
            >
              <Path
                // d="M 0 0 L 10 5 L 0 10 z"
                d="M0.445312 1.52819C0.445312 0.784808 1.22763 0.301313 1.89253 0.633763L8.65646 4.01573C9.3935 4.38425 9.39351 5.43606 8.65646 5.80458L1.89253 9.18655C1.22763 9.519 0.445312 9.0355 0.445312 8.29212V1.52819Z"
                fill={getLineStyle(shots[0]).stroke}
              />
            </Marker>
            
            <Line
              x1="50%"
              y1="43%"
              x2={shots[0].location?.x + "%"}
              y2={shots[0].location?.y + "%"}
              markerEnd={`url(#${id})`}
              strokeLinecap="round"
              style={{
                strokeWidth: "4px",
                ...getLineStyle(shots[0]),
              }}
            />

          // </>
        )} */}

        {shots.length === 1 && shots[0]?.location?.x && (
          <>
            <Marker
              id={`${id}`}
              viewBox="0 0 10 10"
              refX="1"
              refY="5"
              markerUnits="strokeWidth"
              markerWidth="10"
              markerHeight="10"
              orient="auto"
            >
              <Path
                d="M0.445312 1.52819C0.445312 0.784808 1.22763 0.301313 1.89253 0.633763L8.65646 4.01573C9.3935 4.38425 9.39351 5.43606 8.65646 5.80458L1.89253 9.18655C1.22763 9.519 0.445312 9.0355 0.445312 8.29212V1.52819Z"
                fill={getStrokeColor(shots[0])}
              />
            </Marker>

            <Line
              x1={center.x}
              y1={center.y}
              x2={(parseFloat(shots[0].location.x) / 100) * 321}
              y2={(parseFloat(shots[0].location.y) / 100) * 321}
              markerEnd={`url(#${id})`}
              strokeLinecap="round"
              strokeWidth={4}
              stroke={getStrokeColor(shots[0])}
            />
          </>
        )}


        {/* Shots */}

        {/* {shots.map((shot, index) => (
          <Line
            key={`shot-${index}`}
            x1={center.x}
            y1={center.y}
            x2={shot?.x ?? center.x}
            y2={shot?.y ?? center.y}
            stroke={getStrokeColor(shot)}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
        ))} */}

        {/* {shots.map((shot, index) => (
          <Line
            key={`shot-${index}`}
            x1={center.x}
            y1={center.y}
            x2={shot?.x ?? center.x}
            y2={shot?.y ?? center.y}
            stroke={getStrokeColor(shot)}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
        ))} */}

        {
          shots.map((element, index) => {

            const shot = element.location;

            return (
              <Line
                key={`shot-${index}`}
                x1={center.x}
                y1={center.y}
                x2={shot?.x ?? center.x}
                y2={shot?.y ?? center.y}
                stroke={getStrokeColor(element)}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
              />
            )
          })
        }

        {/* <Line
          x1={center.x}
          y1={center.y}
          x2={60.91683627658069}
          y2={95.81842177561066}
          stroke={'#000000'}
          strokeWidth={3}
          strokeLinecap="round"
        /> */}

      </Svg>
    </View>
  );
};

const LegendItem = ({ label, color }) => (
  <View style={styles.legendItem}>
    <View style={[styles.colorBox, { backgroundColor: color }]} />
    <Text>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  legend: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    marginBottom: 16,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 10,
    marginVertical: 5,
  },
  colorBox: {
    width: 12,
    height: 12,
    marginRight: 6,
    borderRadius: 2,
  },
});

export default VisualiseShotArea;
