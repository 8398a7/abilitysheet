import CalHeatMap from 'cal-heatmap';
import 'd3-transition';
// @ts-ignore
import Tooltip from 'cal-heatmap/plugins/Tooltip';
import React, { FC, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../../lib/ducks';
import User from '../../../lib/models/User';
import { apiV1LogCalHeatmapPath, logsPath } from '../../../lib/routes';

const Detail: FC<{ user: User; date: string; items: number }> = ({
  user,
  date,
  items,
}) => {
  if (items === -1) {
    return null;
  }

  return (
    <div className="center">
      <i className="fas fa-sync" />
      <a href={logsPath(user.iidxid, date)}>{date}</a>の更新数は{items}個です
    </div>
  );
};

const tokyoTimeZone = 'Asia/Tokyo';
const tokyoDate = new Intl.DateTimeFormat('sv-SE', {
  timeZone: tokyoTimeZone,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

const cellDate = (timestamp: number) =>
  new Date(timestamp).toISOString().slice(0, 10);

const HeatMap: FC<{ user: User }> = ({ user }) => {
  const mobile = useSelector((state: RootState) =>
    state.$$meta.env.mobileView(),
  );
  const [date, setDate] = useState('');
  const [items, setItems] = useState(-1);

  useEffect(() => {
    if (user.iidxid === undefined) return;

    const cal = new CalHeatMap();
    const request = new AbortController();
    const range = mobile ? 3 : 12;
    const [year, month] = tokyoDate.format(new Date()).split('-').map(Number);
    const start = new Date(Date.UTC(year, month - range, 1));
    const stop = new Date(Date.UTC(year, month, 1));
    const params = new URLSearchParams({
      start: tokyoDate.format(start),
      stop: tokyoDate.format(stop),
    });

    cal.on('click', (_event: MouseEvent, timestamp: number, count?: number) => {
      setDate(cellDate(timestamp));
      setItems(count ?? 0);
    });
    const painted = cal.paint(
      {
        itemSelector: '#cal-heatmap',
        range,
        date: { start, timezone: 'UTC' },
        domain: { type: 'month', label: { text: 'YYYY-MM' } },
        subDomain: { type: 'day', width: 9, height: 9 },
        data: { x: 'timestamp', y: 'count' },
        scale: {
          color: {
            type: 'threshold',
            domain: [10, 20, 30, 40],
            range: ['#d6e685', '#8cc665', '#44a340', '#1e6823', '#0a3e14'],
          },
        },
      },
      [
        [
          Tooltip,
          {
            text: (timestamp: number, count?: number) =>
              `${cellDate(timestamp)} - ${count ?? 0}個の更新`,
          },
        ],
      ],
    );

    fetch(`${apiV1LogCalHeatmapPath(user.iidxid)}?${params}`, {
      signal: request.signal,
    })
      .then((response) => {
        if (!response.ok)
          throw new Error(`Heatmap request failed (${response.status})`);
        return response.json() as Promise<Record<string, number>>;
      })
      .then(async (counts) => {
        await painted;
        if (request.signal.aborted) return;
        await cal.fill(
          Object.entries(counts).map(([timestamp, count]) => ({
            timestamp: Date.parse(tokyoDate.format(Number(timestamp) * 1000)),
            count,
          })),
        );
      })
      .catch((error) => {
        if (!request.signal.aborted) console.error(error);
      });

    return () => {
      request.abort();
      void cal.destroy();
    };
  }, [mobile, user.iidxid]);

  return (
    <article className="message is-info">
      <div className="message-header">更新履歴</div>
      <div className="message-body">
        <div id="cal-heatmap" />
        <Detail {...{ user, date, items }} />
      </div>
    </article>
  );
};

export default HeatMap;
