import FullCalendar, {
  DatesSetInfo,
  EventDisplayInfo,
  EventInput,
  MountInfo,
} from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/react/daygrid';
import jaLocale from '@fullcalendar/react/locales/ja';
import classicThemePlugin from '@fullcalendar/react/themes/classic';
import React, { FC, useEffect, useRef, useState } from 'react';
import Tooltip from 'tooltip.js';

import MyClient from '../../../lib/MyClient';
import { logsPath } from '../../../lib/routes';

const LogCalendar: FC<{ iidxid: string }> = ({ iidxid }) => {
  const [client] = useState(() => new MyClient());
  const [month, setMonth] = useState('');
  const [events, setEvents] = useState<EventInput[]>([]);
  const tooltips = useRef(new WeakMap<HTMLElement, { dispose: () => void }>());

  useEffect(() => {
    if (!month) return;

    let active = true;
    const [year, monthNumber] = month.split('-').map(Number);
    client
      .getLogs(iidxid, year, monthNumber)
      .then(({ logs }) => {
        if (!active) return;

        const titlesByDate = new Map<string, string[]>();
        for (const log of logs) {
          const titles = titlesByDate.get(log.created_date) ?? [];
          titles.push(log.title);
          titlesByDate.set(log.created_date, titles);
        }
        setEvents(
          Array.from(titlesByDate, ([date, titles]) => ({
            title: `${titles.length}個の更新`,
            start: date,
            allDay: true,
            url: logsPath(iidxid, date),
            extendedProps: { titles },
          })),
        );
      })
      .catch((error) => {
        if (active) console.error('Could not load calendar logs', error);
      });
    return () => {
      active = false;
    };
  }, [client, iidxid, month]);

  const handleDatesSet = ({ view }: DatesSetInfo) => {
    const date = view.currentStart;
    setMonth(`${date.getFullYear()}-${date.getMonth() + 1}`);
  };

  const showTooltip = ({ event, el }: MountInfo<EventDisplayInfo>) => {
    const title = document.createElement('div');
    for (const song of event.extendedProps.titles as string[]) {
      const line = document.createElement('div');
      line.textContent = song;
      title.appendChild(line);
    }
    // @ts-ignore
    tooltips.current.set(
      el,
      new Tooltip(el, { title, html: true, placement: 'bottom' }),
    );
  };

  return (
    <FullCalendar
      locale={jaLocale}
      initialView="dayGridMonth"
      plugins={[dayGridPlugin, classicThemePlugin]}
      events={events}
      eventDidMount={showTooltip}
      eventWillUnmount={({ el }) => tooltips.current.get(el)?.dispose()}
      datesSet={handleDatesSet}
    />
  );
};

export default LogCalendar;
