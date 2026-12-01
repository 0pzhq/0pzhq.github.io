// Portable Persona records carry local references. A restored draft from another
// installation must obtain a new selection, even when both installations use HOME.
export function restorePinBindings(family, id, record, workspaceId) {
  if (!record || typeof record !== "object") return record;
  const topic = value => value?.pinWorkspace === workspaceId && Array.isArray(value.pinIds)
    ? value : {...value, pinIds: [], pinWorkspace: "unresolved"};
  const spot = value => value?.pinWorkspace === workspaceId && typeof value.pinId === "string"
    ? value : {...value, pinId: "", pinWorkspace: "unresolved"};
  if (family === "grant") {
    const grant = topic(record);
    return grant.enrolSnapshot ? {...grant, enrolSnapshot: topic(grant.enrolSnapshot)} : grant;
  }
  if (family === "own-spot") return spot(record);
  if (family === "spot-link") {
    const link = record.created || record.pinId || record.anchorSource ? spot(record) : record;
    return link.imported ? {...link, imported: spot(link.imported)} : link;
  }
  if (family !== "browser") return record;
  if (id.startsWith("oz.spot.private.") || id.startsWith("oz.spot.draft.")) return spot(record);
  if ((id.startsWith("oz.enrol.draft.") || id.startsWith("oz.enrol.editor.")) && record.draft && !record.spot) {
    return {...record, draft: topic(record.draft)};
  }
  if (id.startsWith("oz.portability.session.") && record.spotComposer?.value) {
    return {...record, spotComposer: {...record.spotComposer, value: spot(record.spotComposer.value)}};
  }
  return record;
}

/* OZ resource 060 */
