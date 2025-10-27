import RightPanel from './RightPanel';

const PLUGIN_ID = 'com.kokoo.custom';

class Plugin {
  initialize(registry: any, store?: any) {
    const rhsHandle = registry.registerRightHandSidebarComponent(RightPanel, '커스텀 플러그인');
    const rhsId = typeof rhsHandle === 'string' ? rhsHandle : rhsHandle?.id;
    const showAction = typeof rhsHandle === 'object' ? rhsHandle?.showRHSPlugin : undefined;

    const getRhsInfo = () => {
      try {
        const s = store?.getState?.() || {};
        const rhs = (s as any)?.views?.rhs || (s as any)?.rhs || {};
        const isOpen = rhs.isSidebarOpen ?? rhs.isOpen ?? rhs.open ?? false;
        const pluggableId = rhs.pluggableId ?? rhs.pluginId ?? rhs.pluggable_id;
        const state = rhs.rhsState ?? rhs.state;
        return { isOpen, pluggableId, state };
      } catch {
        return { isOpen: false, pluggableId: undefined, state: undefined };
      }
    };

    const openRhs = () => {
      if (!store?.dispatch) return;
      if (showAction) {
        try { store.dispatch(showAction); } catch { }
      } else if (rhsId) {
        try { store.dispatch({ type: 'SELECT_RHS_PLUGIN', id: rhsId }); } catch { }
        try { store.dispatch({ type: 'SELECT_RHS_PLUGIN', pluginId: rhsId }); } catch { }
      }
      try { store.dispatch({ type: 'SET_RHS_OPEN', open: true }); } catch { }
    };

    const closeRhs = () => {
      if (!store?.dispatch) return;

      try { store.dispatch({ type: 'HIDE_RHS' }); } catch { }
      try { store.dispatch({ type: 'SET_RHS_OPEN', open: false }); } catch { }
      try { store.dispatch({ type: 'SELECT_RHS_PLUGIN', id: null }); } catch { }
      try { store.dispatch({ type: 'SELECT_RHS_PLUGIN', pluginId: null }); } catch { }
      try { store.dispatch({ type: 'UPDATE_RHS_STATE', state: null }); } catch { }
      try { store.dispatch({ type: 'UPDATE_RHS_SEARCH_TERMS', terms: '' }); } catch { }
    };

    // ▶ 토글: 우리 RHS가 열려 있으면 닫기, 아니면 열기
    const toggleRhs = () => {
      const info = getRhsInfo();
      const same =
        info.isOpen &&
        (info.pluggableId === rhsId ||
          (info.state === 'plugin' && info.pluggableId === rhsId));
      if (same) {
        closeRhs();
      } else {
        openRhs();
      }
    };

    const thumbsUpIcon = () => <i className="icon fa fa-thumbs-up" />;
    registry.registerChannelHeaderButtonAction(thumbsUpIcon, toggleRhs, '커스텀 플러그인');
  }
}

(window as any).registerPlugin(PLUGIN_ID, new Plugin());
