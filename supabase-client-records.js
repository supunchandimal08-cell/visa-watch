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
  let editingConsentAt = null;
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
      clearForm();
    }
  }
  function clearForm() {
    editingId = null;
    editingConsentAt = null;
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
      consent_recorded_at: privacyConfirmed ? new Date().toISOString() : null,
      consent_method: privacyConfirmed ? "Privacy notice and consent/lawful-basis check confirmed by staff" : ""
    };
  }
  function validate(row) {
    if (!row.client_ref || row.client_ref.length < 3 || row.client_ref.length > 40) return "Enter a client reference (3–40 characters).";
    if (!row.age_range) return "Choose an age range.";
    if (!row.destination) return "Choose a destination.";
    if (!row.application_stage) return "Choose the application stage.";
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
          setTimeout(() => { if (currentUser) loadRecords(); }, 0);
        }
      }).data.subscription;
      if (currentUser) await loadRecords();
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
      status(editingId ? "Client record updated." : "Client record saved. Reference: " + row.client_ref);
      clearForm();
      await loadRecords();
    } catch (e) {
      status("Save failed: " + e.message + ". Check the schema, active team membership and RLS policies.", true);
    }
  }
  function editRecord(row) {
    editingId = row.id;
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
    $("vwClientNew").addEventListener("click", () => { clearForm(); status("New client record form ready."); });
    showSignedIn(false);
    status("Not connected. This module is inactive until the company approves and configures its database.");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
