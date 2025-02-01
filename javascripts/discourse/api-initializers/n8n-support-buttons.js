
import { apiInitializer } from "discourse/lib/api";

export default apiInitializer("0.11.1", (api) => {
  const currentUser = api.getCurrentUser();

  function shouldShowButtons(topic) {
    if (!currentUser) {
      return false;
    }
    if (topic?.category?.name.toLowerCase() != settings.support_buttons_category.toLowerCase()) {
      return false;
    }
    const userGroups = (
      currentUser.groups || []).map((g) => g.name.toLowerCase()
    );
    const allowedGroup = settings.support_buttons_allowed_group.toLowerCase();
    return userGroups.includes(allowedGroup);
  }

  // Set Answered
  // - removes #support-open
  // - adds #support-answered
  // - does not touch #support-out-of-scope
  // => enabled when #support-open is present

  api.registerTopicFooterButton({
    id: "n8n-support-button-set-answered",
    action() {
      // remove
      let updatedTags = this.topic.tags.filter(tag => tag !== "support-open");
      // add
      if (updatedTags.includes("support-answered") === false) {
        updatedTags.push("support-answered");
      }
      this.topic.updateTags(updatedTags);
    },
    disabled() {
      return this.get("topic.tags").includes("support-open") === false;
    },
    priority: 10,
    classNames: ["discourse-n8n-support-button n8n-support-button-set-answered"],
    dependentKeys: [ "topic.tags"],
    icon() { return settings.svg_icons.split("|")[0] },
    title() { return themePrefix("buttons.set_answered.title"); },
    label() { return themePrefix("buttons.set_answered.label"); },
    displayed() { return shouldShowButtons(this.topic); },
    dropdown() { return this.site.mobileView; },
  });

  // Set Out of Scope
  // - adds #support-answered
  // - adds #support-out-of-scope
  // - removes #support-open (if present)
  // => enabled when #support-out-of-scope is not present

  api.registerTopicFooterButton({
    id: "n8n-support-button-set-out-of-scope",
    action() {
      // remove
      let updatedTags = this.topic.tags.filter(tag => tag !== "support-open");
      // add
      if (updatedTags.includes("support-answered") === false) {
        updatedTags.push("support-answered");
      }
      if (updatedTags.includes("support-out-of-scope") === false) {
        updatedTags.push("support-out-of-scope");
      }
      this.topic.updateTags(updatedTags);
    },
    disabled() {
      return this.get("topic.tags").includes("support-out-of-scope");
    },
    priority: 8,
    classNames: ["discourse-n8n-support-button n8n-support-button-set-out-of-scope"],
    dependentKeys: [ "topic.tags"],
    icon() { return settings.svg_icons.split("|")[2] },
    title() { return themePrefix("buttons.set_out_of_scope.title"); },
    label() { return themePrefix("buttons.set_out_of_scope.label"); },
    displayed() { return shouldShowButtons(this.topic); },
    dropdown() { return this.site.mobileView; },
  });

  // Reopen
  // - adds #support-open
  // - removes #support-answered
  // - does not touch #support-out-of-scope
  // => enabled when #support-answered is present

  api.registerTopicFooterButton({
    id: "n8n-support-button-reopen",
    action() {
      // remove
      let updatedTags = this.topic.tags.filter(tag => tag !== "support-answered");
      // add
      if (updatedTags.includes("support-open") === false) {
        updatedTags.push("support-open");
      }
      this.topic.updateTags(updatedTags);
    },
    disabled() {
      return this.get("topic.tags").includes("support-answered") === false;
    },
    priority: 9,
    classNames: ["discourse-n8n-support-button n8n-support-button-reopen"],
    dependentKeys: [ "topic.tags"],
    icon() { return settings.svg_icons.split("|")[1] },
    title() { return themePrefix("buttons.reopen.title"); },
    label() { return themePrefix("buttons.reopen.label"); },
    displayed() { return shouldShowButtons(this.topic); },
    dropdown() { return this.site.mobileView; },
  });

  // Remove Out of Scope
  // - removes #support-out-of-scope
  // - does not touch #support-answered and #support-open
  // => enabled when #support-out-of-scope is present

  api.registerTopicFooterButton({
    id: "n8n-support-button-remove-out-of-scope",
    action() {
      // remove
      let updatedTags = this.topic.tags.filter(tag => tag !== "support-out-of-scope");
      this.topic.updateTags(updatedTags);
    },
    disabled() {
      return this.get("topic.tags").includes("support-out-of-scope") === false;
    },
    priority: 7,
    classNames: ["discourse-n8n-support-button n8n-support-button-remove-out-of-scope"],
    dependentKeys: [ "topic.tags"],
    icon() { return settings.svg_icons.split("|")[3] },
    title() { return themePrefix("buttons.remove_out_of_scope.title"); },
    label() { return themePrefix("buttons.remove_out_of_scope.label"); },
    displayed() { return shouldShowButtons(this.topic); },
    dropdown() { return this.site.mobileView; },
  });

});