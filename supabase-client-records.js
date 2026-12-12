/* VisaWatch secure client records — pre-deployment integration.
   Requires an approved company-owned Supabase project, Auth, schema and RLS.
   Browser may use only the publishable key. Never use a secret/service_role key.
   Until approved and tested, use synthetic test records only. */
(function () {
  const CONFIG_KEY = "visawatch_supabase_public_config_v1";
  let client = null;
  let currentUser = null;
  let authSubscription = null;
  let editingId = null;
  let selectedRecordId = null;
  let editingChecklistId = null;
  let currentChecklistRows = [];
  const $ = (id) => document.getElementById(id);
  const status = (message, isError = false) => {
    const el = $("vwClientRecordStatus");
    if (el) {
      el.textContent = message;
      el.style.color = isError ? "#b42318" : "#16734f";
    }
  };
  const value = (id) => ($(id)?.value || "").trim();
  const setValue = (id, v) => { if ($(id)) $(id).value = v ?? ""; };
  function config() {
    try { return JSON.parse(localStorage.getItem(CONFIG_KEY) || "{}"); }
    catch (_) { return {}; }
  }
  function showSignedIn(isSignedIn) {
    const area = $("vwClientRecordWorkspace");
    if (area) area.hidden = !isSignedIn;
    const login = $("vwClientRecordLogin");
    if (login) login.hidden = isSignedIn;
    if (!isSignedIn) {
      const list = $("vwClientRecordList");
      if (list) list.textContent = "";
      const checklist = $("vwClientChecklistPanel");
      if (checklist) checklist.hidden = true;
      const adminPanel = $("vwAdminTeamPanel");
      if (adminPanel) adminPanel.hidden = true;
      const adminList = $("vwAdminTeamList");
      if (adminList) adminList.textContent = "";
      const checklistItems = $("vwChecklistItems");
      if (checklistItems) checklistItems.textContent = "";
      const audit = $("vwChecklistAudit");
      if (audit) audit.textContent = "";
      selectedRecordId = null;
      currentChecklistRows = [];
      clearChecklistForm();
      clearForm();
    }
  }
  function clearForm() {
    editingId = null;
    ["vwcRef","vwcNationality","vwcResidence","vwcDestination","vwcQualification",
     "vwcEnglish","vwcInterest","vwcFunding","vwcNextAction","vwcFollowUp","vwcAge"].forEach(id => setValue(id, ""));
    setValue("vwcStage", "New enquiry");
    setValue("vwcPrivacyConfirmed", "");
    const privacy = $("vwcPrivacyConfirmed");
    if (privacy) privacy.checked = false;
    const save = $("vwcSave");
    if (save) save.textContent = "Save client record";
  }
  function formData() {
    const privacyConfirmed = $("vwcPrivacyConfirmed")?.checked === true;
    return {
      client_ref: value("vwcRef"),
      age_range: value("vwcAge"),
      nationality: value("vwcNationality"),
      current_residence: value("vwcResidence"),
      destination: value("vwcDestination"),
      qualification_summary: value("vwcQualification"),
      english_level: value("vwcEnglish"),
      study_interest: value("vwcInterest"),
      funding_category: value("vwcFunding"),
      application_stage: value("vwcStage"),
      next_follow_up: value("vwcFollowUp") || null,
      next_action: value("vwcNextAction"),
      consent_method: privacyConfirmed ? "Privacy notice provided; consent recorded where applicable" : ""
    };
  }
  function validate(row) {
    if (!row.client_ref || row.client_ref.length < 3 || row.client_ref.length > 40) return "Enter a client reference (3–40 characters).";
    if (!row.age_range) return "Choose an age range.";
    if (!row.destination) return "Choose a destination.";
    if (!row.application_stage) return "Choose the application stage.";
    const limits = {
      age_range: 30, nationality: 80, current_residence: 100, destination: 80,
      qualification_summary: 1000, english_level: 50, study_interest: 500,
      funding_category: 80, next_action: 500
    };
    for (const [field, max] of Object.entries(limits)) {
      if (String(row[field] || "").length > max) {
        return "Please shorten " + field.replaceAll("_", " ") + " to " + max + " characters or fewer.";
      }
    }
    if (!$("vwcPrivacyConfirmed")?.checked) return "Confirm the privacy notice and applicable consent/lawful-basis check before saving.";
    return "";
  }
  async function connect() {
    const url = value("vwClientProjectUrl").replace(/\/$/, "");
    const key = value("vwClientPublishableKey");
    if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url) || !key.startsWith("sb_publishable_")) {
      status("Check the Supabase Project URL and publishable key. Never use a secret/service_role key.", true);
      return;
    }
    if (!window.supabase || typeof window.supabase.createClient !== "function") {
      status("Supabase library did not load. Refresh and try again.", true);
      return;
    }
    try {
      if (authSubscription?.unsubscribe) authSubscription.unsubscribe();
      currentUser = null;
      client = window.supabase.createClient(url, key, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
      localStorage.setItem(CONFIG_KEY, JSON.stringify({url, key}));
      const {data, error} = await client.auth.getSession();
      if (error) throw error;
      currentUser = data.session?.user || null;
      showSignedIn(!!currentUser);
      status(currentUser ? "Signed in as " + currentUser.email : "Project connected. Sign in with your company account.");
      authSubscription = client.auth.onAuthStateChange((event, session) => {
        currentUser = session?.user || null;
        showSignedIn(!!currentUser);
        if (event === "SIGNED_OUT") status("Signed out. Client records are hidden.");
        if (event === "SIGNED_IN" && currentUser) {
          status("Signed in as " + currentUser.email);
          setTimeout(() => { if (currentUser) { loadRecords(); refreshAdminTeam(); } }, 0);
        }
      }).data.subscription;
      if (currentUser) { await loadRecords(); await refreshAdminTeam(); }
    } catch (e) {
      status("Connection failed: " + e.message, true);
    }
  }
  async function signIn() {
    if (!client) { status("Connect the approved company project first.", true); return; }
    const email = value("vwClientEmail");
    const password = $("vwClientPassword")?.value || "";
    if (!email || !password) { status("Enter your company email and password.", true); return; }
    try {
      const {data, error} = await client.auth.signInWithPassword({email, password});
      if (error) throw error;
      currentUser = data.user || data.session?.user || null;
      $("vwClientPassword").value = "";
      showSignedIn(!!currentUser);
      status("Signed in as " + (currentUser?.email || email));
      await loadRecords();
    } catch (e) { status("Sign-in failed: " + e.message, true); }
  }
  async function signOut() {
    if (!client) return;
    const {error} = await client.auth.signOut();
    if (error) { status("Sign-out failed: " + error.message, true); return; }
    currentUser = null;
    $("vwClientPassword").value = "";
    showSignedIn(false);
    status("Signed out. Client records are hidden.");
  }
  async function saveRecord() {
    if (!client || !currentUser) { status("Connect and sign in before saving.", true); return; }
    const row = formData();
    const issue = validate(row);
    if (issue) { status(issue, true); return; }
    try {
      let result;
      if (editingId) {
        result = await client.from("client_records").update(row).eq("id", editingId).select("id").single();
      } else {
        row.created_by = currentUser.id;
        row.assigned_to = currentUser.id;
        result = await client.from("client_records").insert(row).select("id").single();
      }
      if (result.error) throw result.error;
      const savedId = result.data.id;
      status(editingId ? "Client record updated." : "Client record saved. Reference: " + row.client_ref);
      clearForm();
      await loadRecords();
      selectedRecordId = savedId;
      await loadChecklist({id:savedId, client_ref:row.client_ref});
    } catch (e) {
      status("Save failed: " + e.message + ". Check the schema, active team membership and RLS policies.", true);
    }
  }
  function editRecord(row) {
    editingId = row.id;
    selectedRecordId = row.id;
    loadChecklist(row);
    setValue("vwcRef", row.client_ref);
    setValue("vwcAge", row.age_range);
    setValue("vwcNationality", row.nationality);
    setValue("vwcResidence", row.current_residence);
    setValue("vwcDestination", row.destination);
    setValue("vwcQualification", row.qualification_summary);
    setValue("vwcEnglish", row.english_level);
    setValue("vwcInterest", row.study_interest);
    setValue("vwcFunding", row.funding_category);
    setValue("vwcStage", row.application_stage);
    setValue("vwcFollowUp", row.next_follow_up);
    setValue("vwcNextAction", row.next_action);
    if ($("vwcPrivacyConfirmed")) $("vwcPrivacyConfirmed").checked = !!row.consent_recorded_at;
    $("vwcSave").textContent = "Update client record";
    status("Editing " + row.client_ref + ". Save to update the accessible record.");
    $("vwcRef").scrollIntoView({behavior:"smooth", block:"center"});
  }
  function clearChecklistForm() {
    editingChecklistId = null;
    setValue("vwdLabel", "");
    setValue("vwdStatus", "Pending");
    setValue("vwdFollowUp", "");
    setValue("vwdNote", "");
    const save = $("vwdSave");
    if (save) save.textContent = "Add checklist item";
  }
  function safeText(tag, text, className) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    el.textContent = text == null ? "" : String(text);
    return el;
  }
  async function loadChecklist(record) {
    if (!client || !currentUser || !record?.id) return;
    selectedRecordId = record.id;
    const panel = $("vwClientChecklistPanel");
    panel.hidden = false;
    $("vwChecklistHeading").textContent = "Document checklist · " + (record.client_ref || "Selected client");
    clearChecklistForm();
    try {
      const {data, error} = await client.from("client_checklist_items")
        .select("id,client_record_id,item_label,item_status,follow_up_date,counsellor_note,checked_by,checked_at,created_at")
        .eq("client_record_id", record.id).order("created_at", {ascending:true});
      if (error) throw error;
      currentChecklistRows = data || [];
      const host = $("vwChecklistItems");
      host.textContent = "";
      if (!currentChecklistRows.length) host.append(safeText("p","No checklist items added for this client yet.","doc-help"));
      currentChecklistRows.forEach(item => {
        const card = document.createElement("article");
        card.className = "source-card";
        card.style.cssText = "margin:8px 0;padding:12px";
        card.append(safeText("strong",item.item_label));
        card.append(safeText("p","Status: " + item.item_status + (item.follow_up_date ? " · Follow-up: " + item.follow_up_date : ""), "doc-help"));
        if (item.counsellor_note) card.append(safeText("p",item.counsellor_note,"doc-help"));
        if (item.item_status === "Verified") {
          const reviewer = item.checked_by ? "Reviewer account …" + item.checked_by.slice(-8) : "Reviewer recorded";
          card.append(safeText("p",reviewer + (item.checked_at ? " · " + new Date(item.checked_at).toLocaleString() : ""), "doc-help"));
        }
        const edit = safeText("button","Edit item","smallbtn");
        edit.type = "button";
        edit.addEventListener("click", () => {
          editingChecklistId = item.id;
          setValue("vwdLabel",item.item_label);
          setValue("vwdStatus",item.item_status);
          setValue("vwdFollowUp",item.follow_up_date);
          setValue("vwdNote",item.counsellor_note);
          $("vwdSave").textContent = "Update checklist item";
          $("vwdLabel").scrollIntoView({behavior:"smooth",block:"center"});
        });
        card.append(edit);
        host.append(card);
      });
      await loadChecklistAudit(currentChecklistRows);
    } catch (e) {
      status("Checklist could not be loaded: " + e.message + ". Confirm checklist migration and RLS policies.", true);
    }
  }
  async function saveChecklistItem() {
    if (!client || !currentUser || !selectedRecordId) {
      status("Open a client record before adding checklist items.", true); return;
    }
    const label = value("vwdLabel");
    if (!label || label.length > 160) { status("Enter a checklist label (1–160 characters).",true); return; }
    const row = {
      item_label: label,
      item_status: value("vwdStatus"),
      follow_up_date: value("vwdFollowUp") || null,
      counsellor_note: value("vwdNote")
    };
    if (!["Pending","Received","Verified","Not required"].includes(row.item_status)) {
      status("Choose a valid checklist status.",true); return;
    }
    try {
      let result;
      if (editingChecklistId) {
        result = await client.from("client_checklist_items").update(row).eq("id",editingChecklistId).eq("client_record_id",selectedRecordId).select("id").single();
      } else {
        row.client_record_id = selectedRecordId;
        row.created_by = currentUser.id;
        result = await client.from("client_checklist_items").insert(row).select("id").single();
      }
      if (result.error) throw result.error;
      clearChecklistForm();
      status("Checklist item saved. Verification identity and timestamp are database-controlled.");
      const record = currentChecklistRows[0];
      await loadChecklist({id:selectedRecordId,client_ref:$("vwChecklistHeading").textContent.split(" · ").slice(1).join(" · ")});
    } catch (e) {
      status("Checklist save failed: " + e.message + ". Confirm migrations, active membership and RLS.",true);
    }
  }
  async function loadChecklistAudit(items) {
    const host = $("vwChecklistAudit");
    const notice = $("vwChecklistAuditNotice");
    host.textContent = "";
    if (!items.length) { notice.textContent = "No checklist audit events yet. Audit history is administrator-only."; return; }
    try {
      const {data:admin, error:adminError} = await client.rpc("vw_is_admin");
      if (adminError) throw adminError;
      if (!admin) {
        notice.textContent = "Administrator-only audit history. Current verification details are shown on each checklist item.";
        return;
      }
      const ids = items.map(item => item.id);
      const {data, error} = await client.from("client_record_audit")
        .select("record_id,action,actor_user_id,changed_fields,occurred_at")
        .eq("table_name","client_checklist_items").in("record_id",ids)
        .order("occurred_at",{ascending:false}).limit(50);
      if (error) throw error;
      notice.textContent = "Administrator view · checklist changes only · latest 50 events. Old/new document contents are never stored.";
      if (!data?.length) { host.textContent = "No audit events found."; return; }
      data.forEach(event => {
        const actor = event.actor_user_id ? "Account …" + event.actor_user_id.slice(-8) : "System / unavailable actor";
        host.append(safeText("p",new Date(event.occurred_at).toLocaleString() + " · " + event.action + " · " + actor + " · Fields: " + (event.changed_fields || []).join(", "),"doc-help"));
      });
    } catch (e) {
      notice.textContent = "Audit history unavailable. Only authorised administrators can read this log.";
    }
  }
  async function refreshAdminTeam() {
    const panel = $("vwAdminTeamPanel");
    if (!panel || !client || !currentUser) return;
    panel.hidden = true;
    try {
      const {data:isAdmin, error:roleError} = await client.rpc("vw_is_admin");
      if (roleError) throw roleError;
      if (!isAdmin) return;
      panel.hidden = false;
      const {data, error} = await client.from("team_members")
        .select("user_id,role,is_active,created_at")
        .order("created_at",{ascending:true});
      if (error) throw error;
      const host = $("vwAdminTeamList");
      host.textContent = "";
      if (!data?.length) { host.textContent = "No staff memberships found."; return; }
      data.forEach(member => {
        const card = document.createElement("article");
        card.className = "source-card";
        card.style.cssText = "padding:12px;margin:8px 0";
        const self = member.user_id === currentUser.id;
        card.append(safeText("strong","Staff account …" + member.user_id.slice(-8) + (self ? " · You" : "")));
        card.append(safeText("p","Added: " + new Date(member.created_at).toLocaleDateString() + " · " + (member.is_active ? "Active" : "Inactive"),"doc-help"));
        const controls = document.createElement("div");
        controls.style.cssText = "display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:8px";
        const role = document.createElement("select");
        role.setAttribute("aria-label","Role for staff account ending " + member.user_id.slice(-8));
        ["counsellor","admin"].forEach(v => {
          const option = document.createElement("option");
          option.value = v;
          option.textContent = v === "admin" ? "Admin" : "Counsellor";
          role.append(option);
        });
        role.value = member.role;
        const activeLabel = document.createElement("label");
        const active = document.createElement("input");
        active.type = "checkbox";
        active.checked = member.is_active;
        activeLabel.append(active,document.createTextNode(" Active"));
        const save = safeText("button","Save access","smallbtn");
        save.type = "button";
        if (self) {
          role.disabled = true;
          active.disabled = true;
          save.disabled = true;
          save.title = "Ask another admin to change your access.";
        }
        save.addEventListener("click",async () => {
          save.disabled = true;
          try {
            const {error:updateError} = await client.from("team_members")
              .update({role:role.value,is_active:active.checked})
              .eq("user_id",member.user_id);
            if (updateError) throw updateError;
            status("Staff access updated for account …" + member.user_id.slice(-8) + ".");
            await refreshAdminTeam();
          } catch(e) {
            status("Staff access was not changed: " + e.message + ". The database may be protecting the last administrator.",true);
            save.disabled = false;
          }
        });
        controls.append(role,activeLabel,save);
        card.append(controls);
        host.append(card);
      });
    } catch(e) {
      status("Admin staff list unavailable. Confirm the admin role, migration and RLS policies.",true);
    }
  }
  async function loadRecords() {
    if (!client || !currentUser) return;
    try {
      const {data, error} = await client.from("client_records")
        .select("id,client_ref,age_range,nationality,current_residence,destination,qualification_summary,english_level,study_interest,funding_category,application_stage,next_follow_up,next_action,consent_recorded_at,updated_at")
        .order("updated_at", {ascending:false}).limit(100);
      if (error) throw error;
      const host = $("vwClientRecordList");
      host.textContent = "";
      if (!data?.length) {
        host.textContent = "No client records are visible to this account yet.";
        status("Loaded 0 accessible client record(s).");
        return;
      }
      data.forEach(row => {
        const card = document.createElement("article");
        card.className = "panel";
        card.style.cssText = "padding:12px;margin:10px 0";
        const heading = document.createElement("strong");
        heading.textContent = row.client_ref + " · " + (row.destination || "Destination not set");
        const details = document.createElement("p");
        details.style.cssText = "font-size:12px;color:var(--muted);margin:6px 0";
        details.textContent = [row.age_range, row.application_stage, row.next_follow_up ? "Follow-up " + row.next_follow_up : ""].filter(Boolean).join(" · ");
        const edit = document.createElement("button");
        edit.type = "button";
        edit.className = "smallbtn";
        edit.textContent = "Open / update";
        edit.addEventListener("click", () => editRecord(row));
        card.append(heading, details, edit);
        host.appendChild(card);
      });
      status("Loaded " + data.length + " accessible client record(s).");
    } catch (e) {
      status("Could not load client records: " + e.message + ". Confirm SQL migrations and RLS tests.", true);
    }
  }
  function init() {
    if (!$("vwClientRecordPanel")) return;
    const cfg = config();
    setValue("vwClientProjectUrl", cfg.url || "");
    setValue("vwClientPublishableKey", cfg.key || "");
    $("vwClientConnect").addEventListener("click", connect);
    $("vwClientSignIn").addEventListener("click", signIn);
    $("vwClientSignOut").addEventListener("click", signOut);
    $("vwcSave").addEventListener("click", saveRecord);
    $("vwcClear").addEventListener("click", clearForm);
    $("vwClientRefresh").addEventListener("click", loadRecords);
    $("vwdSave").addEventListener("click", saveChecklistItem);
    $("vwdClear").addEventListener("click", clearChecklistForm);
    $("vwAdminRefresh").addEventListener("click", refreshAdminTeam);
    $("vwClientNew").addEventListener("click", () => { selectedRecordId = null; currentChecklistRows = []; $("vwClientChecklistPanel").hidden = true; clearChecklistForm(); clearForm(); status("New client record form ready."); });
    showSignedIn(false);
    status("Not connected. This module is inactive until the company approves and configures its database.");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
