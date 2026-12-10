import React, { SFC, useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { RootState } from '../../../ducks';
import { actions } from '../../../ducks/Sheet';
import Presentation from './presentation';

const VersionCheckbox: SFC = () => {
  const dispatch = useDispatch();
  const versions = useSelector((state: RootState) => state.$$sheet.versions);

  const [reverse, setReverse] = useState(false);

  const handleChangeReverse = useCallback(() => {
    const url = new URL(location.href);
    const values = url.searchParams.getAll('reverse_sheet');
    if (!reverse && values.length === 0) {
      url.searchParams.set('reverse_sheet', 'true');
      history.replaceState('', '', url.origin + url.pathname + url.search);
    } else if (reverse && (values.length > 1 || values[0])) {
      url.searchParams.delete('reverse_sheet');
      history.replaceState('', '', url.origin + url.pathname + url.search);
    }
    setReverse(!reverse);
    dispatch(actions.reverseAbilities());
  }, [reverse]);

  useEffect(() => {
    const values = new URLSearchParams(location.search).getAll('reverse_sheet');
    if (values.length === 1 && values[0] === 'true') {
      handleChangeReverse();
    }
  }, []);

  const handleToggleVersion = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.value === '0') {
        versions.forEach((version) => {
          const targetInput = document.querySelector<HTMLInputElement>(
            `input[name="version-check"][value="${version[1]}"]`,
          );
          if (targetInput) {
            targetInput.checked = !targetInput.checked;
          }
          dispatch(actions.toggleVersion(version[1]));
        });
      } else {
        dispatch(actions.toggleVersion(parseInt(e.target.value, 10)));
      }
    },
    [],
  );

  return (
    <Presentation
      {...{ versions, reverse, handleToggleVersion, handleChangeReverse }}
    />
  );
};

export default VersionCheckbox;
