import React from 'react';
import { View } from 'react-native';
import {
    VictoryAxis,
    VictoryChart,
    VictoryLegend,
    VictoryLine,
    VictoryTooltip,
    VictoryVoronoiContainer,
} from 'victory-native';

export default function WormChart() {
  const wormData = [
    { over: 1, teamA: 5, teamAW: 0, teamB: 6, teamBW: 1 },
    { over: 2, teamA: 15, teamAW: 1, teamB: 14, teamBW: 1 },
    { over: 3, teamA: 25, teamAW: 2, teamB: 21, teamBW: 2 },
  ];

  return (
    <View style={{ padding: 16 }}>
      <VictoryChart
        height={300}
        domainPadding={20}
        containerComponent={<VictoryVoronoiContainer />}
      >
        <VictoryLegend
          x={125}
          y={10}
          orientation="horizontal"
          gutter={20}
          data={[
            { name: 'Team A', symbol: { fill: '#E9001B' } },
            { name: 'Team B', symbol: { fill: '#0047B2' } },
          ]}
        />

        <VictoryAxis label="Overs" />
        <VictoryAxis dependentAxis label="Runs" />

        <VictoryLine
          data={wormData}
          x="over"
          y="teamA"
          style={{ data: { stroke: '#E9001B', strokeWidth: 3 } }}
          labels={({ datum }) => `W: ${datum.teamAW}`}
          labelComponent={<VictoryTooltip />}
        />
        <VictoryLine
          data={wormData}
          x="over"
          y="teamB"
          style={{ data: { stroke: '#0047B2', strokeWidth: 3 } }}
          labels={({ datum }) => `W: ${datum.teamBW}`}
          labelComponent={<VictoryTooltip />}
        />
      </VictoryChart>
    </View>
  );
}
