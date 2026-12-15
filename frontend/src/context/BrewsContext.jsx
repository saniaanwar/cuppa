import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { useAuth } from './AuthContext.jsx';
import * as brewService from '../services/brewService.js';

const BrewsContext = createContext(null);

export function BrewsProvider({ children }) {
  const { user } = useAuth();
  const [state, setState] = useState({ userId: null, brews: [] });

  useEffect(() => {
    if (!user) {
      setState({ userId: null, brews: [] });
      return undefined;
    }
    let cancelled = false;
    setState({ userId: null, brews: [] }); // not ready while the real fetch is in flight
    brewService.listBrews().then(
      (brews) => {
        if (!cancelled) setState({ userId: user.id, brews });
      },
      () => {
        if (!cancelled) setState({ userId: user.id, brews: [] });
      },
    );
    return () => {
      cancelled = true;
    };
  }, [user]);

  const addBrew = useCallback(async (input) => {
    const brew = await brewService.createBrew(input);
    setState((prev) => ({ ...prev, brews: [...prev.brews, brew] }));
    return brew;
  }, []);

  const updateBrew = useCallback(async (id, input) => {
    const brew = await brewService.updateBrew(id, input);
    setState((prev) => ({
      ...prev,
      brews: prev.brews.map((b) => (b.id === id ? brew : b)),
    }));
    return brew;
  }, []);

  const deleteBrew = useCallback(async (id) => {
    await brewService.deleteBrew(id);
    setState((prev) => ({ ...prev, brews: prev.brews.filter((b) => b.id !== id) }));
  }, []);

  const value = useMemo(
    () => ({
      brews: state.brews,
      ready: Boolean(user) && state.userId === user.id,
      getBrew: (id) => state.brews.find((b) => b.id === id) ?? null,
      addBrew,
      updateBrew,
      deleteBrew,
    }),
    [state, user, addBrew, updateBrew, deleteBrew],
  );

  return <BrewsContext.Provider value={value}>{children}</BrewsContext.Provider>;
}

BrewsProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useBrews() {
  const context = useContext(BrewsContext);
  if (!context) throw new Error('useBrews must be used inside <BrewsProvider>');
  return context;
}
