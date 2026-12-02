# LeagueFlow source function index

LeagueFlow 1.2.1 defines 895 named functions and methods in the plugin
bootstrap and PHP modules, and 106 named functions in its browser scripts.
Names follow source order. The JavaScript list includes named declarations
and variables assigned a function expression. For settings, capability
checks and WordPress registrations, see the [function catalog](FUNCTIONS.md).

## PHP

### [leagueflow.php](../../leagueflow.php)

[`leagueflow`](../../leagueflow.php#L86)

### [includes/class-activator.php](../../includes/class-activator.php)

[`activate`](../../includes/class-activator.php#L22) · [`cleanup`](../../includes/class-activator.php#L57)

### [includes/class-admin-guide.php](../../includes/class-admin-guide.php)

[`register`](../../includes/class-admin-guide.php#L10) · [`register_menu`](../../includes/class-admin-guide.php#L14) · [`render`](../../includes/class-admin-guide.php#L18)

### [includes/class-admin-requests.php](../../includes/class-admin-requests.php)

[`__construct`](../../includes/class-admin-requests.php#L40) · [`register`](../../includes/class-admin-requests.php#L50) · [`service`](../../includes/class-admin-requests.php#L61) · [`action_labels`](../../includes/class-admin-requests.php#L70) · [`get_filters`](../../includes/class-admin-requests.php#L87) · [`url`](../../includes/class-admin-requests.php#L116)

[`load`](../../includes/class-admin-requests.php#L135) · [`render_page`](../../includes/class-admin-requests.php#L187) · [`render_reconcile_form`](../../includes/class-admin-requests.php#L360) · [`handle_reconcile`](../../includes/class-admin-requests.php#L386) · [`player_label`](../../includes/class-admin-requests.php#L415) · [`summary`](../../includes/class-admin-requests.php#L426)

[`is_resolved_placement`](../../includes/class-admin-requests.php#L458) · [`current_team_ids`](../../includes/class-admin-requests.php#L471) · [`team_label`](../../includes/class-admin-requests.php#L487) · [`render_status`](../../includes/class-admin-requests.php#L520) · [`render_detail`](../../includes/class-admin-requests.php#L541) · [`render_action_form`](../../includes/class-admin-requests.php#L644)

[`render_history`](../../includes/class-admin-requests.php#L705) · [`render_notice`](../../includes/class-admin-requests.php#L745) · [`handle_action`](../../includes/class-admin-requests.php#L789) · [`apply`](../../includes/class-admin-requests.php#L836) · [`notify`](../../includes/class-admin-requests.php#L859) · [`safe_return_url`](../../includes/class-admin-requests.php#L904)

[`redirect`](../../includes/class-admin-requests.php#L919) · [`register_record_meta_box`](../../includes/class-admin-requests.php#L930) · [`render_record_meta_box`](../../includes/class-admin-requests.php#L940)

### [includes/class-admin-results.php](../../includes/class-admin-results.php)

[`__construct`](../../includes/class-admin-results.php#L46) · [`register`](../../includes/class-admin-results.php#L56) · [`stages`](../../includes/class-admin-results.php#L62) · [`count_waiting`](../../includes/class-admin-results.php#L73) · [`load`](../../includes/class-admin-results.php#L84) · [`counts`](../../includes/class-admin-results.php#L133)

[`url`](../../includes/class-admin-results.php#L138) · [`render_page`](../../includes/class-admin-results.php#L147) · [`render_stage`](../../includes/class-admin-results.php#L206) · [`render_row`](../../includes/class-admin-results.php#L246) · [`render_notice`](../../includes/class-admin-results.php#L327) · [`finish_request`](../../includes/class-admin-results.php#L338)

[`parse_local_time`](../../includes/class-admin-results.php#L346) · [`handle_action`](../../includes/class-admin-results.php#L359) · [`handle_bulk`](../../includes/class-admin-results.php#L408)

### [includes/class-admin-setup.php](../../includes/class-admin-setup.php)

[`__construct`](../../includes/class-admin-setup.php#L52) · [`register`](../../includes/class-admin-setup.php#L62) · [`download_tutorial`](../../includes/class-admin-setup.php#L71) · [`record_types`](../../includes/class-admin-setup.php#L99) · [`statuses`](../../includes/class-admin-setup.php#L111) · [`count_records`](../../includes/class-admin-setup.php#L123) · [`record_query_args`](../../includes/class-admin-setup.php#L138)

[`checks`](../../includes/class-admin-setup.php#L173) · [`unassigned_records`](../../includes/class-admin-setup.php#L276) · [`plan`](../../includes/class-admin-setup.php#L295) · [`validate_record_ids`](../../includes/class-admin-setup.php#L382) · [`has_bracket_links`](../../includes/class-admin-setup.php#L394) · [`apply`](../../includes/class-admin-setup.php#L427)

[`preview_key`](../../includes/class-admin-setup.php#L505) · [`remember_preview`](../../includes/class-admin-setup.php#L515) · [`posted_input`](../../includes/class-admin-setup.php#L524) · [`handle_preview`](../../includes/class-admin-setup.php#L541) · [`handle_apply`](../../includes/class-admin-setup.php#L569) · [`render_page`](../../includes/class-admin-setup.php#L606)

[`render_all_sports`](../../includes/class-admin-setup.php#L634) · [`render_sport`](../../includes/class-admin-setup.php#L679) · [`render_mapping`](../../includes/class-admin-setup.php#L719) · [`render_preview`](../../includes/class-admin-setup.php#L848)

### [includes/class-admin.php](../../includes/class-admin.php)

[`__construct`](../../includes/class-admin.php#L153) · [`setup_admin`](../../includes/class-admin.php#L172) · [`render_setup_page`](../../includes/class-admin.php#L181) · [`register`](../../includes/class-admin.php#L190) · [`add_join_request_row_actions`](../../includes/class-admin.php#L259) · [`register_menus`](../../includes/class-admin.php#L282)

[`register_legacy_page_aliases`](../../includes/class-admin.php#L377) · [`get_legacy_alias_target`](../../includes/class-admin.php#L414) · [`get_context_sport_slug`](../../includes/class-admin.php#L432) · [`get_context_screen_label`](../../includes/class-admin.php#L461) · [`render_context_bar`](../../includes/class-admin.php#L512) · [`filter_add_new_url`](../../includes/class-admin.php#L593)

[`filter_default_hidden_columns`](../../includes/class-admin.php#L610) · [`remove_duplicate_taxonomy_boxes`](../../includes/class-admin.php#L637) · [`filter_quick_edit_taxonomies`](../../includes/class-admin.php#L661) · [`remove_duplicate_block_editor_panels`](../../includes/class-admin.php#L678) · [`count_pending_requests`](../../includes/class-admin.php#L698) · [`filter_admin_menu_parent_file`](../../includes/class-admin.php#L726)

[`filter_admin_menu_submenu_file`](../../includes/class-admin.php#L739) · [`register_meta_boxes`](../../includes/class-admin.php#L754) · [`handle_assign_placement`](../../includes/class-admin.php#L772) · [`render_sports_page`](../../includes/class-admin.php#L798) · [`render_sport_dashboard_page`](../../includes/class-admin.php#L870) · [`render_dashboard_page`](../../includes/class-admin.php#L881)

[`render_attention_queue`](../../includes/class-admin.php#L988) · [`render_utilities_page`](../../includes/class-admin.php#L1062) · [`render_field_availability_page`](../../includes/class-admin.php#L1174) · [`render_field_availability_form`](../../includes/class-admin.php#L1234) · [`render_field_availability_table`](../../includes/class-admin.php#L1349) · [`render_auto_schedule_form`](../../includes/class-admin.php#L1428)

[`render_available_slots_preview`](../../includes/class-admin.php#L1521) · [`render_standings_page`](../../includes/class-admin.php#L1598) · [`render_standings_diagnostics`](../../includes/class-admin.php#L1662) · [`render_admin_standings_table`](../../includes/class-admin.php#L1701) · [`render_admin_sport_standings_overview`](../../includes/class-admin.php#L1758) · [`render_brackets_page`](../../includes/class-admin.php#L1811)

[`render_choose_sport_page`](../../includes/class-admin.php#L1853) · [`render_fixtures_page`](../../includes/class-admin.php#L1878) · [`handle_generate_fixtures`](../../includes/class-admin.php#L2046) · [`render_settings_page`](../../includes/class-admin.php#L2155) · [`render_rule_overrides_card`](../../includes/class-admin.php#L2194) · [`render_rule_override_form`](../../includes/class-admin.php#L2275)

[`handle_save_rule_override`](../../includes/class-admin.php#L2326) · [`render_demo_data_card`](../../includes/class-admin.php#L2366) · [`render_team_metabox`](../../includes/class-admin.php#L2426) · [`render_team_sport_row`](../../includes/class-admin.php#L2493) · [`save_team_sport_choice`](../../includes/class-admin.php#L2545) · [`hold_sportless_team_as_draft`](../../includes/class-admin.php#L2585)

[`render_player_metabox`](../../includes/class-admin.php#L2626) · [`render_team_roster_metabox`](../../includes/class-admin.php#L2776) · [`render_match_metabox`](../../includes/class-admin.php#L2856) · [`render_match_events_metabox`](../../includes/class-admin.php#L3008) · [`render_calendar_event_metabox`](../../includes/class-admin.php#L3033) · [`save_team_meta`](../../includes/class-admin.php#L3139)

[`save_player_meta`](../../includes/class-admin.php#L3187) · [`save_match_meta`](../../includes/class-admin.php#L3279) · [`match_form_state`](../../includes/class-admin.php#L3311) · [`save_match_meta_locked`](../../includes/class-admin.php#L3320) · [`validate_match_scores`](../../includes/class-admin.php#L3629) · [`save_calendar_event_meta`](../../includes/class-admin.php#L3671)

[`is_valid_local_datetime`](../../includes/class-admin.php#L3741) · [`save_calendar_event_sport_choice`](../../includes/class-admin.php#L3759) · [`team_columns`](../../includes/class-admin.php#L3796) · [`player_columns`](../../includes/class-admin.php#L3816) · [`match_columns`](../../includes/class-admin.php#L3837) · [`calendar_event_columns`](../../includes/class-admin.php#L3860)

[`join_request_columns`](../../includes/class-admin.php#L3881) · [`render_team_column`](../../includes/class-admin.php#L3901) · [`render_player_column`](../../includes/class-admin.php#L3935) · [`get_sport_label_for_slug`](../../includes/class-admin.php#L4011) · [`render_join_request_column`](../../includes/class-admin.php#L4024) · [`render_match_column`](../../includes/class-admin.php#L4058)

[`render_schedule_cell`](../../includes/class-admin.php#L4105) · [`render_calendar_event_column`](../../includes/class-admin.php#L4123) · [`team_sortable_columns`](../../includes/class-admin.php#L4166) · [`player_sortable_columns`](../../includes/class-admin.php#L4180) · [`match_sortable_columns`](../../includes/class-admin.php#L4192) · [`drop_initial_publish_date_sort`](../../includes/class-admin.php#L4206)

[`calendar_event_sortable_columns`](../../includes/class-admin.php#L4220) · [`render_admin_sport_filter`](../../includes/class-admin.php#L4235) · [`get_list_term_filter`](../../includes/class-admin.php#L4324) · [`get_requested_match_status`](../../includes/class-admin.php#L4336) · [`get_list_filter_context`](../../includes/class-admin.php#L4344) · [`handle_admin_sorting`](../../includes/class-admin.php#L4372)

[`filter_admin_sort_clauses`](../../includes/class-admin.php#L4566) · [`get_unscheduled_meta_clause`](../../includes/class-admin.php#L4601) · [`get_requested_schedule_view`](../../includes/class-admin.php#L4621) · [`filter_list_views`](../../includes/class-admin.php#L4635) · [`format_list_view`](../../includes/class-admin.php#L4700) · [`count_list_posts`](../../includes/class-admin.php#L4719)

[`filter_admin_terms_by_sport`](../../includes/class-admin.php#L4804) · [`register_match_bulk_actions`](../../includes/class-admin.php#L4841) · [`handle_match_bulk_actions`](../../includes/class-admin.php#L4863) · [`maybe_force_sport_setup`](../../includes/class-admin.php#L4950) · [`is_sport_setup_screen`](../../includes/class-admin.php#L4988) · [`render_admin_notices`](../../includes/class-admin.php#L4999)

[`handle_seed_demo`](../../includes/class-admin.php#L5129) · [`handle_save_sports`](../../includes/class-admin.php#L5160) · [`handle_save_field_availability`](../../includes/class-admin.php#L5196) · [`handle_delete_field_availability`](../../includes/class-admin.php#L5239) · [`handle_auto_schedule_matches`](../../includes/class-admin.php#L5267) · [`handle_export_players`](../../includes/class-admin.php#L5341)

[`build_player_export_bundle`](../../includes/class-admin.php#L5421) · [`send_export_download`](../../includes/class-admin.php#L5474) · [`get_player_export_filename`](../../includes/class-admin.php#L5499) · [`get_player_export_inner_filename`](../../includes/class-admin.php#L5512) · [`can_save`](../../includes/class-admin.php#L5524) · [`maybe_generate_player_login`](../../includes/class-admin.php#L5542)

[`get_unique_player_username`](../../includes/class-admin.php#L5583) · [`save_team_manager_accounts`](../../includes/class-admin.php#L5602) · [`save_player_identity_meta`](../../includes/class-admin.php#L5632) · [`get_field_page_url`](../../includes/class-admin.php#L5669) · [`get_sport_scope_label`](../../includes/class-admin.php#L5689) · [`get_sport_labelled_term_options`](../../includes/class-admin.php#L5709)

[`get_term_options_for_sport`](../../includes/class-admin.php#L5735) · [`sanitize_admin_date`](../../includes/class-admin.php#L5780) · [`render_user_select`](../../includes/class-admin.php#L5802) · [`get_searchable_select_attributes`](../../includes/class-admin.php#L5840) · [`get_portal_user_options`](../../includes/class-admin.php#L5855) · [`render_select`](../../includes/class-admin.php#L5886)

[`update_or_delete_meta`](../../includes/class-admin.php#L5915) · [`queue_notice`](../../includes/class-admin.php#L5933) · [`store_schedule_result`](../../includes/class-admin.php#L5957) · [`sync_match_title`](../../includes/class-admin.php#L5970) · [`get_current_page_slug`](../../includes/class-admin.php#L5992) · [`get_current_leagueflow_admin_menu_slug`](../../includes/class-admin.php#L6004)

[`get_current_leagueflow_admin_submenu_file`](../../includes/class-admin.php#L6032) · [`get_current_admin_file`](../../includes/class-admin.php#L6066) · [`get_current_admin_plugin_page_slug`](../../includes/class-admin.php#L6077) · [`get_current_admin_post_type`](../../includes/class-admin.php#L6090) · [`get_current_admin_taxonomy`](../../includes/class-admin.php#L6121) · [`is_enabled_sport_slug`](../../includes/class-admin.php#L6145)

[`get_leagueflow_admin_post_types`](../../includes/class-admin.php#L6154) · [`get_leagueflow_taxonomy_submenu_files`](../../includes/class-admin.php#L6163) · [`get_current_requested_sport_slug`](../../includes/class-admin.php#L6176) · [`get_requested_league_level_slug`](../../includes/class-admin.php#L6215) · [`count_visible_posts`](../../includes/class-admin.php#L6234) · [`get_sport_content_counts`](../../includes/class-admin.php#L6244)

[`count_dashboard_records`](../../includes/class-admin.php#L6279) · [`render_sport_level_breakdown`](../../includes/class-admin.php#L6301) · [`get_sport_filterable_post_types`](../../includes/class-admin.php#L6342) · [`get_taxonomy_sport_filterable_post_types`](../../includes/class-admin.php#L6351) · [`assign_default_sport_if_missing`](../../includes/class-admin.php#L6366) · [`assign_default_league_level_if_missing`](../../includes/class-admin.php#L6393)

[`assign_league_level_from_request`](../../includes/class-admin.php#L6415) · [`get_default_league_level_id`](../../includes/class-admin.php#L6438) · [`find_default_league_level_id`](../../includes/class-admin.php#L6451) · [`get_editor_sport_slug`](../../includes/class-admin.php#L6469) · [`is_assignable_sport_slug`](../../includes/class-admin.php#L6485) · [`get_sport_choice_options`](../../includes/class-admin.php#L6503)

[`get_submitted_sport_choice`](../../includes/class-admin.php#L6529) · [`render_no_enabled_sports_notice`](../../includes/class-admin.php#L6538) · [`get_editor_league_level_id`](../../includes/class-admin.php#L6554) · [`get_league_level_terms`](../../includes/class-admin.php#L6565) · [`get_league_level_options`](../../includes/class-admin.php#L6574) · [`get_team_options`](../../includes/class-admin.php#L6590)

[`get_knockout_target_options`](../../includes/class-admin.php#L6631) · [`render_context_filters`](../../includes/class-admin.php#L6700) · [`get_admin_season_choice`](../../includes/class-admin.php#L6772) · [`get_requested_sport_slug`](../../includes/class-admin.php#L6781)

### [includes/class-assets.php](../../includes/class-assets.php)

[`register`](../../includes/class-assets.php#L22) · [`register_assets`](../../includes/class-assets.php#L33) · [`asset_version`](../../includes/class-assets.php#L106) · [`enqueue_admin_assets`](../../includes/class-assets.php#L118) · [`enqueue_block_editor_assets`](../../includes/class-assets.php#L182) · [`get_term_dataset`](../../includes/class-assets.php#L210)

[`get_post_dataset`](../../includes/class-assets.php#L251)

### [includes/class-availability.php](../../includes/class-availability.php)

[`statuses`](../../includes/class-availability.php#L40) · [`register`](../../includes/class-availability.php#L53) · [`on_delete_post`](../../includes/class-availability.php#L64) · [`table_name`](../../includes/class-availability.php#L75) · [`maybe_create_table`](../../includes/class-availability.php#L86) · [`create_table`](../../includes/class-availability.php#L99)

[`set`](../../includes/class-availability.php#L131) · [`get_status`](../../includes/class-availability.php#L167) · [`statuses_for_player`](../../includes/class-availability.php#L191) · [`counts`](../../includes/class-availability.php#L227) · [`delete_for_match`](../../includes/class-availability.php#L270)

### [includes/class-blocks.php](../../includes/class-blocks.php)

[`__construct`](../../includes/class-blocks.php#L29) · [`register`](../../includes/class-blocks.php#L38) · [`register_blocks`](../../includes/class-blocks.php#L47)

### [includes/class-cli.php](../../includes/class-cli.php)

[`__construct`](../../includes/class-cli.php#L29) · [`register`](../../includes/class-cli.php#L38) · [`finish_scored`](../../includes/class-cli.php#L70) · [`row`](../../includes/class-cli.php#L126)

### [includes/class-exporter.php](../../includes/class-exporter.php)

[`__construct`](../../includes/class-exporter.php#L29) · [`get_export_sport_slugs`](../../includes/class-exporter.php#L39) · [`build_player_roster_csv`](../../includes/class-exporter.php#L57) · [`safe_csv_cell`](../../includes/class-exporter.php#L83) · [`build_player_roster_xlsx`](../../includes/class-exporter.php#L98) · [`get_player_roster_rows_for_sports`](../../includes/class-exporter.php#L119)

[`normalize_sport_slugs`](../../includes/class-exporter.php#L139) · [`get_player_roster_rows`](../../includes/class-exporter.php#L152) · [`get_matching_player_team_ids`](../../includes/class-exporter.php#L205) · [`build_player_roster_row`](../../includes/class-exporter.php#L244) · [`get_player_roster_headers`](../../includes/class-exporter.php#L302) · [`normalize_player_roster_args`](../../includes/class-exporter.php#L343)

[`get_post_statuses_for_scope`](../../includes/class-exporter.php#L372) · [`get_date_query`](../../includes/class-exporter.php#L387) · [`player_has_sport`](../../includes/class-exporter.php#L415) · [`get_readable_post_status`](../../includes/class-exporter.php#L431) · [`sanitize_date_value`](../../includes/class-exporter.php#L443) · [`build_xlsx`](../../includes/class-exporter.php#L457)

[`xlsx_sheet_xml`](../../includes/class-exporter.php#L495) · [`xlsx_columns_xml`](../../includes/class-exporter.php#L530) · [`xlsx_content_types_xml`](../../includes/class-exporter.php#L547) · [`xlsx_root_rels_xml`](../../includes/class-exporter.php#L562) · [`xlsx_workbook_xml`](../../includes/class-exporter.php#L575) · [`xlsx_workbook_rels_xml`](../../includes/class-exporter.php#L587)

[`xlsx_column_name`](../../includes/class-exporter.php#L600) · [`xlsx_xml_space_attribute`](../../includes/class-exporter.php#L619) · [`sanitize_sheet_title`](../../includes/class-exporter.php#L629) · [`xml_escape`](../../includes/class-exporter.php#L645)

### [includes/class-field-availability-manager.php](../../includes/class-field-availability-manager.php)

[`register`](../../includes/class-field-availability-manager.php#L75) · [`get_match_duration_minutes`](../../includes/class-field-availability-manager.php#L89) · [`load_scheduling_constraints`](../../includes/class-field-availability-manager.php#L112) · [`pair_key`](../../includes/class-field-availability-manager.php#L126) · [`get_weekday_options`](../../includes/class-field-availability-manager.php#L143) · [`get_update_modes`](../../includes/class-field-availability-manager.php#L160)

[`get_availabilities`](../../includes/class-field-availability-manager.php#L174) · [`get_availability`](../../includes/class-field-availability-manager.php#L237) · [`get_availability_options`](../../includes/class-field-availability-manager.php#L253) · [`format_availability_label`](../../includes/class-field-availability-manager.php#L269) · [`save_availability`](../../includes/class-field-availability-manager.php#L292) · [`delete_availability`](../../includes/class-field-availability-manager.php#L329)

[`get_available_slots`](../../includes/class-field-availability-manager.php#L361) · [`schedule_match`](../../includes/class-field-availability-manager.php#L385) · [`schedule_matches`](../../includes/class-field-availability-manager.php#L398) · [`schedule_matches_locked`](../../includes/class-field-availability-manager.php#L416) · [`schedule_one_match`](../../includes/class-field-availability-manager.php#L508) · [`schedule_one_match_locked`](../../includes/class-field-availability-manager.php#L524)

[`persist_schedule`](../../includes/class-field-availability-manager.php#L593) · [`can_schedule_target`](../../includes/class-field-availability-manager.php#L645) · [`without_match_conflicts`](../../includes/class-field-availability-manager.php#L652) · [`find_datetime_slot_for_match`](../../includes/class-field-availability-manager.php#L674) · [`slot_rest_penalty`](../../includes/class-field-availability-manager.php#L733) · [`violates_rematch_gap`](../../includes/class-field-availability-manager.php#L775)

[`sort_matches_most_constrained_first`](../../includes/class-field-availability-manager.php#L808) · [`find_venue_slot_for_existing_datetime`](../../includes/class-field-availability-manager.php#L863) · [`build_slots`](../../includes/class-field-availability-manager.php#L939) · [`get_availability_window_for_date`](../../includes/class-field-availability-manager.php#L1018) · [`is_slot_open`](../../includes/class-field-availability-manager.php#L1045) · [`reserve_slot_for_match`](../../includes/class-field-availability-manager.php#L1110)

[`get_conflicts`](../../includes/class-field-availability-manager.php#L1153) · [`get_scheduleable_matches`](../../includes/class-field-availability-manager.php#L1282) · [`normalize_schedule_args`](../../includes/class-field-availability-manager.php#L1372) · [`is_schedule_id`](../../includes/class-field-availability-manager.php#L1450) · [`sanitize_availability`](../../includes/class-field-availability-manager.php#L1464) · [`normalize_availability`](../../includes/class-field-availability-manager.php#L1520)

[`availability_matches_date`](../../includes/class-field-availability-manager.php#L1547) · [`get_match_team_ids`](../../includes/class-field-availability-manager.php#L1569) · [`get_match_sport_slug`](../../includes/class-field-availability-manager.php#L1588) · [`slot_matches_sport`](../../includes/class-field-availability-manager.php#L1599) · [`sync_match_title_from_meta`](../../includes/class-field-availability-manager.php#L1613) · [`normalize_venue_key`](../../includes/class-field-availability-manager.php#L1629)

[`times_overlap`](../../includes/class-field-availability-manager.php#L1642) · [`sanitize_date`](../../includes/class-field-availability-manager.php#L1652) · [`sanitize_time`](../../includes/class-field-availability-manager.php#L1670) · [`timestamp_from_datetime`](../../includes/class-field-availability-manager.php#L1693) · [`date_shift`](../../includes/class-field-availability-manager.php#L1716)

### [includes/class-fixture-generator.php](../../includes/class-fixture-generator.php)

[`__construct`](../../includes/class-fixture-generator.php#L55) · [`build_rounds`](../../includes/class-fixture-generator.php#L71) · [`count_matches`](../../includes/class-fixture-generator.php#L165) · [`get_context_team_ids`](../../includes/class-fixture-generator.php#L182) · [`persist`](../../includes/class-fixture-generator.php#L226) · [`preview`](../../includes/class-fixture-generator.php#L332)

[`generate`](../../includes/class-fixture-generator.php#L405) · [`existing_pair_keys`](../../includes/class-fixture-generator.php#L554) · [`scope_key`](../../includes/class-fixture-generator.php#L623) · [`pair_key`](../../includes/class-fixture-generator.php#L635) · [`lock`](../../includes/class-fixture-generator.php#L649) · [`unlock`](../../includes/class-fixture-generator.php#L659)

[`assign_context_terms`](../../includes/class-fixture-generator.php#L670) · [`normalize_context`](../../includes/class-fixture-generator.php#L694)

### [includes/class-github-updater.php](../../includes/class-github-updater.php)

[`register`](../../includes/class-github-updater.php#L17) · [`plugin_file`](../../includes/class-github-updater.php#L23) · [`manifest`](../../includes/class-github-updater.php#L28) · [`package_url`](../../includes/class-github-updater.php#L59) · [`check_update`](../../includes/class-github-updater.php#L63) · [`plugin_information`](../../includes/class-github-updater.php#L83)

[`verify_download`](../../includes/class-github-updater.php#L109)

### [includes/class-join-request-service.php](../../includes/class-join-request-service.php)

[`shared`](../../includes/class-join-request-service.php#L65) · [`register`](../../includes/class-join-request-service.php#L78) · [`statuses`](../../includes/class-join-request-service.php#L93) · [`status_label`](../../includes/class-join-request-service.php#L108) · [`current_user_can_review`](../../includes/class-join-request-service.php#L120) · [`inspect`](../../includes/class-join-request-service.php#L147)

[`state_token`](../../includes/class-join-request-service.php#L254) · [`flag_labels`](../../includes/class-join-request-service.php#L263) · [`warning_flags`](../../includes/class-join-request-service.php#L286) · [`available_actions`](../../includes/class-join-request-service.php#L296) · [`get_assignable_teams`](../../includes/class-join-request-service.php#L365) · [`apply_action`](../../includes/class-join-request-service.php#L424)

[`apply_team_manager_decision`](../../includes/class-join-request-service.php#L474) · [`with_fresh_request`](../../includes/class-join-request-service.php#L546) · [`is_reviewable_record`](../../includes/class-join-request-service.php#L588) · [`apply_locked`](../../includes/class-join-request-service.php#L603) · [`add_to_team`](../../includes/class-join-request-service.php#L693) · [`handle_roster_additions`](../../includes/class-join-request-service.php#L736)

[`reconcile_new_memberships`](../../includes/class-join-request-service.php#L756) · [`source_label`](../../includes/class-join-request-service.php#L851) · [`add_history`](../../includes/class-join-request-service.php#L872) · [`get_history`](../../includes/class-join-request-service.php#L891) · [`team_fits_request`](../../includes/class-join-request-service.php#L906) · [`filter_teams_for_request`](../../includes/class-join-request-service.php#L925)

[`get_player_team_ids_in_sport`](../../includes/class-join-request-service.php#L944) · [`flush_request_cache`](../../includes/class-join-request-service.php#L972) · [`lock`](../../includes/class-join-request-service.php#L984) · [`unlock`](../../includes/class-join-request-service.php#L1001) · [`lock_name`](../../includes/class-join-request-service.php#L1011)

### [includes/class-knockout-service.php](../../includes/class-knockout-service.php)

[`register`](../../includes/class-knockout-service.php#L28) · [`handle_match_save`](../../includes/class-knockout-service.php#L46) · [`handle_referee_result`](../../includes/class-knockout-service.php#L61) · [`synchronize_result`](../../includes/class-knockout-service.php#L69) · [`is_unstarted`](../../includes/class-knockout-service.php#L105) · [`retract_slot`](../../includes/class-knockout-service.php#L111)

[`get_bracket`](../../includes/class-knockout-service.php#L132) · [`get_bracket_tree`](../../includes/class-knockout-service.php#L203) · [`build_bracket_node`](../../includes/class-knockout-service.php#L261) · [`format_bracket_match`](../../includes/class-knockout-service.php#L299) · [`advance_winner`](../../includes/class-knockout-service.php#L353) · [`advance_winner_locked`](../../includes/class-knockout-service.php#L365)

[`write_slot`](../../includes/class-knockout-service.php#L419) · [`is_authorized_referee_slot`](../../includes/class-knockout-service.php#L466) · [`can_edit_bracket_match`](../../includes/class-knockout-service.php#L474) · [`can_inspect_bracket_match`](../../includes/class-knockout-service.php#L483) · [`is_committed_referee_result`](../../includes/class-knockout-service.php#L490) · [`can_advance_to`](../../includes/class-knockout-service.php#L503)

[`determine_winner_team_id`](../../includes/class-knockout-service.php#L534) · [`build_query_args`](../../includes/class-knockout-service.php#L600) · [`get_round_order`](../../includes/class-knockout-service.php#L661)

### [includes/class-match-status.php](../../includes/class-match-status.php)

[`defer_transitions`](../../includes/class-match-status.php#L44) · [`flush_transitions`](../../includes/class-match-status.php#L49) · [`status_for_score_entry`](../../includes/class-match-status.php#L59) · [`register`](../../includes/class-match-status.php#L74) · [`statuses`](../../includes/class-match-status.php#L85) · [`outcome_label`](../../includes/class-match-status.php#L96)

[`is_valid_score`](../../includes/class-match-status.php#L115) · [`capture_previous_status`](../../includes/class-match-status.php#L144) · [`on_status_updated`](../../includes/class-match-status.php#L163) · [`on_status_added`](../../includes/class-match-status.php#L192) · [`fire_transition`](../../includes/class-match-status.php#L210)

### [includes/class-plugin.php](../../includes/class-plugin.php)

[`instance`](../../includes/class-plugin.php#L43) · [`__construct`](../../includes/class-plugin.php#L54) · [`register`](../../includes/class-plugin.php#L117) · [`renderer`](../../includes/class-plugin.php#L132)

### [includes/class-portal.php](../../includes/class-portal.php)

[`__construct`](../../includes/class-portal.php#L29) · [`register`](../../includes/class-portal.php#L38) · [`register_block`](../../includes/class-portal.php#L52) · [`maybe_create_portal_page`](../../includes/class-portal.php#L66) · [`maybe_upgrade_portal_page_content`](../../includes/class-portal.php#L107) · [`render_portal_block`](../../includes/class-portal.php#L134)

[`get_portal_block_content`](../../includes/class-portal.php#L143) · [`get_upgraded_portal_page_content`](../../includes/class-portal.php#L153) · [`render_portal`](../../includes/class-portal.php#L189) · [`render_portal_shell`](../../includes/class-portal.php#L295) · [`get_requested_onboarding_path`](../../includes/class-portal.php#L313) · [`get_requested_dashboard_view`](../../includes/class-portal.php#L324)

[`render_dashboard_navigation`](../../includes/class-portal.php#L339) · [`user_can_begin_registration`](../../includes/class-portal.php#L367) · [`render_role_choice`](../../includes/class-portal.php#L376) · [`render_registration_closed`](../../includes/class-portal.php#L404) · [`render_registration_email_denied`](../../includes/class-portal.php#L417) · [`handle_form_submission`](../../includes/class-portal.php#L435)

[`handle_wp_user_deleted`](../../includes/class-portal.php#L525) · [`render_logged_out`](../../includes/class-portal.php#L571) · [`render_access_denied`](../../includes/class-portal.php#L603) · [`render_player_dashboard`](../../includes/class-portal.php#L633) · [`render_player_team_memberships`](../../includes/class-portal.php#L735) · [`render_player_setup`](../../includes/class-portal.php#L782)

[`render_manager_dashboard`](../../includes/class-portal.php#L945) · [`render_captain_registration_panel`](../../includes/class-portal.php#L1029) · [`render_onboarding_progress`](../../includes/class-portal.php#L1172) · [`render_manager_team`](../../includes/class-portal.php#L1194) · [`render_join_request_form`](../../includes/class-portal.php#L1317) · [`render_player_join_requests`](../../includes/class-portal.php#L1397)

[`render_team_join_requests`](../../includes/class-portal.php#L1440) · [`render_roster_player_form`](../../includes/class-portal.php#L1500) · [`handle_complete_player_onboarding`](../../includes/class-portal.php#L1558) · [`handle_update_player_profile`](../../includes/class-portal.php#L1750) · [`handle_request_join_team`](../../includes/class-portal.php#L1813) · [`create_join_request`](../../includes/class-portal.php#L1908)

[`notify_new_join_request`](../../includes/class-portal.php#L1962) · [`notify_player_request_decision`](../../includes/class-portal.php#L2003) · [`handle_complete_captain_onboarding`](../../includes/class-portal.php#L2028) · [`handle_review_join_request`](../../includes/class-portal.php#L2212) · [`handle_update_team_profile`](../../includes/class-portal.php#L2287) · [`handle_add_player`](../../includes/class-portal.php#L2321)

[`handle_update_roster_player`](../../includes/class-portal.php#L2397) · [`handle_remove_roster_player`](../../includes/class-portal.php#L2424) · [`save_roster_player_fields`](../../includes/class-portal.php#L2449) · [`maybe_save_uploaded_image`](../../includes/class-portal.php#L2518) · [`save_uploaded_image`](../../includes/class-portal.php#L2533) · [`snapshot_player_profile`](../../includes/class-portal.php#L2576)

[`restore_player_profile`](../../includes/class-portal.php#L2599) · [`player_needs_initial_setup`](../../includes/class-portal.php#L2637) · [`player_name_needs_setup`](../../includes/class-portal.php#L2650) · [`is_placeholder_player_name`](../../includes/class-portal.php#L2665) · [`player_sport_level_needs_setup`](../../includes/class-portal.php#L2684) · [`player_sport_level_fields_are_available`](../../includes/class-portal.php#L2697)

[`render_player_sport_level_fields`](../../includes/class-portal.php#L2707) · [`sanitize_player_sport_level_submission`](../../includes/class-portal.php#L2765) · [`save_player_sport_level_preferences`](../../includes/class-portal.php#L2816) · [`get_player_preference_sports`](../../includes/class-portal.php#L2852) · [`get_player_sport_level_preferences`](../../includes/class-portal.php#L2865) · [`get_player_sport_level_preferences_from_terms`](../../includes/class-portal.php#L2916)

[`render_player_sport_level_summary`](../../includes/class-portal.php#L2962) · [`sync_user_display_name`](../../includes/class-portal.php#L2990) · [`get_player_id_for_user`](../../includes/class-portal.php#L3020) · [`player_author_can_link_accounts`](../../includes/class-portal.php#L3075) · [`find_player_id_by_user`](../../includes/class-portal.php#L3087) · [`find_player_id_by_email`](../../includes/class-portal.php#L3112)

[`user_can_access_portal`](../../includes/class-portal.php#L3137) · [`user_can_manage_team`](../../includes/class-portal.php#L3164) · [`user_can_manage_roster_player`](../../includes/class-portal.php#L3186) · [`is_managed_roster_self`](../../includes/class-portal.php#L3209) · [`get_eligible_captain_sports`](../../includes/class-portal.php#L3224) · [`get_requested_manager_team_id`](../../includes/class-portal.php#L3255)

[`get_manager_teams`](../../includes/class-portal.php#L3273) · [`get_team_player_posts`](../../includes/class-portal.php#L3304) · [`assign_player_sport_from_team`](../../includes/class-portal.php#L3315) · [`get_league_level_terms`](../../includes/class-portal.php#L3333) · [`get_default_league_level_id`](../../includes/class-portal.php#L3342) · [`render_player_team_links`](../../includes/class-portal.php#L3356)

[`player_has_team_in_sport`](../../includes/class-portal.php#L3382) · [`player_has_other_team_in_sport`](../../includes/class-portal.php#L3406) · [`get_sport_label`](../../includes/class-portal.php#L3429) · [`get_requestable_sport_teams`](../../includes/class-portal.php#L3447) · [`get_player_registration_states`](../../includes/class-portal.php#L3484) · [`find_team_id_by_title_and_sport`](../../includes/class-portal.php#L3548)

[`get_or_create_captain_player_id`](../../includes/class-portal.php#L3582) · [`get_default_user_full_name`](../../includes/class-portal.php#L3636) · [`get_player_join_requests`](../../includes/class-portal.php#L3660) · [`count_pending_join_requests`](../../includes/class-portal.php#L3684) · [`get_team_join_requests`](../../includes/class-portal.php#L3713) · [`find_pending_join_request_for_sport`](../../includes/class-portal.php#L3747)

[`find_pending_join_request`](../../includes/class-portal.php#L3782) · [`render_upcoming_matches_for_teams`](../../includes/class-portal.php#L3829) · [`get_upcoming_matches_for_teams`](../../includes/class-portal.php#L3846) · [`render_upcoming_matches`](../../includes/class-portal.php#L3872) · [`render_match_stack`](../../includes/class-portal.php#L3888) · [`get_upcoming_matches`](../../includes/class-portal.php#L3907)

[`handle_set_availability`](../../includes/class-portal.php#L3934) · [`player_can_rsvp_match`](../../includes/class-portal.php#L3964) · [`render_player_rsvp_matches`](../../includes/class-portal.php#L3989) · [`render_team_availability_summary`](../../includes/class-portal.php#L4038) · [`render_hidden_fields`](../../includes/class-portal.php#L4079) · [`store_onboarding_draft`](../../includes/class-portal.php#L4096)

[`get_onboarding_draft`](../../includes/class-portal.php#L4161) · [`render_notice`](../../includes/class-portal.php#L4178) · [`validate_registration_consent`](../../includes/class-portal.php#L4244) · [`save_registration_consent`](../../includes/class-portal.php#L4253) · [`render_consent_renewal`](../../includes/class-portal.php#L4261) · [`render_panel`](../../includes/class-portal.php#L4275)

[`get_portal_url`](../../includes/class-portal.php#L4288) · [`redirect_with_notice`](../../includes/class-portal.php#L4310)

### [includes/class-post-types.php](../../includes/class-post-types.php)

[`register`](../../includes/class-post-types.php#L22) · [`protect_rest_match_workflow`](../../includes/class-post-types.php#L40) · [`protect_private_rest_directories`](../../includes/class-post-types.php#L57) · [`validate_rest_identity`](../../includes/class-post-types.php#L79) · [`is_rest_user_id`](../../includes/class-post-types.php#L132) · [`filter_rest_directory_search`](../../includes/class-post-types.php#L137)

[`register_post_types`](../../includes/class-post-types.php#L152) · [`register_meta`](../../includes/class-post-types.php#L309) · [`register_string_meta`](../../includes/class-post-types.php#L404) · [`register_email_meta`](../../includes/class-post-types.php#L426) · [`register_url_meta`](../../includes/class-post-types.php#L448) · [`register_user_ids_meta`](../../includes/class-post-types.php#L470)

[`register_integer_meta`](../../includes/class-post-types.php#L500) · [`register_signed_integer_meta`](../../includes/class-post-types.php#L525) · [`register_boolean_meta`](../../includes/class-post-types.php#L549) · [`sanitize_boolean`](../../includes/class-post-types.php#L569) · [`use_classic_editor_for_supported_types`](../../includes/class-post-types.php#L584)

### [includes/class-public-matches-api.php](../../includes/class-public-matches-api.php)

[`register`](../../includes/class-public-matches-api.php#L15) · [`register_routes`](../../includes/class-public-matches-api.php#L19) · [`collection_args`](../../includes/class-public-matches-api.php#L31) · [`validate_date`](../../includes/class-public-matches-api.php#L50) · [`invalid`](../../includes/class-public-matches-api.php#L54) · [`filters`](../../includes/class-public-matches-api.php#L59)

[`query`](../../includes/class-public-matches-api.php#L105) · [`get_collection`](../../includes/class-public-matches-api.php#L143) · [`terms`](../../includes/class-public-matches-api.php#L200) · [`team`](../../includes/class-public-matches-api.php#L207) · [`score`](../../includes/class-public-matches-api.php#L214) · [`record`](../../includes/class-public-matches-api.php#L218)

### [includes/class-referee.php](../../includes/class-referee.php)

[`__construct`](../../includes/class-referee.php#L46) · [`register`](../../includes/class-referee.php#L51) · [`ensure_roles`](../../includes/class-referee.php#L64) · [`maybe_create_desk_page`](../../includes/class-referee.php#L77) · [`desk_url`](../../includes/class-referee.php#L107) · [`can_use_desk`](../../includes/class-referee.php#L116)

[`post_states`](../../includes/class-referee.php#L121) · [`robots`](../../includes/class-referee.php#L129) · [`assigned_users`](../../includes/class-referee.php#L141) · [`match_teams`](../../includes/class-referee.php#L146) · [`can_access`](../../includes/class-referee.php#L156) · [`can_view_team`](../../includes/class-referee.php#L186)

[`valid_result_context`](../../includes/class-referee.php#L195) · [`user_player_ids`](../../includes/class-referee.php#L223) · [`user_team_ids`](../../includes/class-referee.php#L248) · [`flush_team_cache`](../../includes/class-referee.php#L261) · [`playing_team`](../../includes/class-referee.php#L266) · [`conflicts`](../../includes/class-referee.php#L284)

[`conflict_messages`](../../includes/class-referee.php#L296) · [`score_error`](../../includes/class-referee.php#L314) · [`state_token`](../../includes/class-referee.php#L341) · [`results`](../../includes/class-referee.php#L357) · [`submit_result`](../../includes/class-referee.php#L375) · [`handle_submission`](../../includes/class-referee.php#L390)

[`register_menu`](../../includes/class-referee.php#L415) · [`register_meta_box`](../../includes/class-referee.php#L423) · [`render_assignment_box`](../../includes/class-referee.php#L429) · [`save_assignments`](../../includes/class-referee.php#L460) · [`handle_access_change`](../../includes/class-referee.php#L485) · [`render_admin_page`](../../includes/class-referee.php#L526)

[`render_staff_page`](../../includes/class-referee.php#L536) · [`local_time`](../../includes/class-referee.php#L602) · [`match_ids`](../../includes/class-referee.php#L613) · [`team_ids`](../../includes/class-referee.php#L663) · [`take_notice`](../../includes/class-referee.php#L685) · [`url`](../../includes/class-referee.php#L696)

[`query_arg`](../../includes/class-referee.php#L702) · [`render`](../../includes/class-referee.php#L706) · [`render_unavailable`](../../includes/class-referee.php#L734) · [`render_search_form`](../../includes/class-referee.php#L738) · [`when_options`](../../includes/class-referee.php#L769) · [`render_home`](../../includes/class-referee.php#L779)

[`render_search_results`](../../includes/class-referee.php#L822) · [`context_label`](../../includes/class-referee.php#L876) · [`render_section`](../../includes/class-referee.php#L888) · [`badges`](../../includes/class-referee.php#L910) · [`match_item`](../../includes/class-referee.php#L935) · [`card`](../../includes/class-referee.php#L942)

[`render_match`](../../includes/class-referee.php#L948) · [`render_roster`](../../includes/class-referee.php#L978) · [`render_score_form`](../../includes/class-referee.php#L1021) · [`render_team`](../../includes/class-referee.php#L1094)

### [includes/class-registration-consent.php](../../includes/class-registration-consent.php)

[`register`](../../includes/class-registration-consent.php#L20) · [`labels`](../../includes/class-registration-consent.php#L25) · [`sanitize_documents`](../../includes/class-registration-consent.php#L33) · [`documents`](../../includes/class-registration-consent.php#L53) · [`records`](../../includes/class-registration-consent.php#L65) · [`pending`](../../includes/class-registration-consent.php#L70)

[`is_current`](../../includes/class-registration-consent.php#L90) · [`validate_submission`](../../includes/class-registration-consent.php#L95) · [`record`](../../includes/class-registration-consent.php#L120) · [`render_fields`](../../includes/class-registration-consent.php#L154) · [`register_meta_box`](../../includes/class-registration-consent.php#L183) · [`render_meta_box`](../../includes/class-registration-consent.php#L188)

### [includes/class-renderer.php](../../includes/class-renderer.php)

[`__construct`](../../includes/class-renderer.php#L59) · [`render_league_table`](../../includes/class-renderer.php#L71) · [`render_sport_standings`](../../includes/class-renderer.php#L110) · [`render_team_list`](../../includes/class-renderer.php#L183) · [`render_team_roster`](../../includes/class-renderer.php#L220) · [`render_match_list`](../../includes/class-renderer.php#L264)

[`render_match_archive`](../../includes/class-renderer.php#L306) · [`post_visibility_sql`](../../includes/class-renderer.php#L319) · [`match_visibility_sql`](../../includes/class-renderer.php#L336) · [`query_visible_posts`](../../includes/class-renderer.php#L354) · [`render_match_calendar`](../../includes/class-renderer.php#L376) · [`get_calendar_items`](../../includes/class-renderer.php#L621)

[`get_calendar_page`](../../includes/class-renderer.php#L626) · [`normalize_match_calendar_items`](../../includes/class-renderer.php#L747) · [`normalize_standalone_calendar_items`](../../includes/class-renderer.php#L816) · [`get_event_poster`](../../includes/class-renderer.php#L881) · [`calendar_datetime`](../../includes/class-renderer.php#L905) · [`build_calendar_sport_data`](../../includes/class-renderer.php#L919)

[`build_calendar_type_data`](../../includes/class-renderer.php#L945) · [`get_calendar_event_type_label`](../../includes/class-renderer.php#L986) · [`get_league_level_terms`](../../includes/class-renderer.php#L1001) · [`truthy_shortcode_value`](../../includes/class-renderer.php#L1011) · [`get_sport_display_label`](../../includes/class-renderer.php#L1026) · [`render_match_card`](../../includes/class-renderer.php#L1042)

[`render_knockout_bracket`](../../includes/class-renderer.php#L1083) · [`render_team_single`](../../includes/class-renderer.php#L1119) · [`render_team_page`](../../includes/class-renderer.php#L1158) · [`get_team_items`](../../includes/class-renderer.php#L1189) · [`get_roster_items`](../../includes/class-renderer.php#L1294) · [`get_calendar_event_items`](../../includes/class-renderer.php#L1325)

[`get_match_items`](../../includes/class-renderer.php#L1434) · [`get_match_item`](../../includes/class-renderer.php#L1606) · [`enqueue_frontend_assets`](../../includes/class-renderer.php#L1621) · [`map_calendar_event_item`](../../includes/class-renderer.php#L1631) · [`map_match_item`](../../includes/class-renderer.php#L1688) · [`season_sport_context`](../../includes/class-renderer.php#L1772)

[`resolve_context_sport_slug`](../../includes/class-renderer.php#L1793) · [`get_populated_match_fields`](../../includes/class-renderer.php#L1823) · [`render_template`](../../includes/class-renderer.php#L1850)

### [includes/class-rest-controller.php](../../includes/class-rest-controller.php)

[`__construct`](../../includes/class-rest-controller.php#L49) · [`register`](../../includes/class-rest-controller.php#L60) · [`register_routes`](../../includes/class-rest-controller.php#L69) · [`get_standings`](../../includes/class-rest-controller.php#L223) · [`get_matches`](../../includes/class-rest-controller.php#L238) · [`get_teams`](../../includes/class-rest-controller.php#L264)

[`can_read_teams`](../../includes/class-rest-controller.php#L278) · [`get_bracket`](../../includes/class-rest-controller.php#L288) · [`get_availability`](../../includes/class-rest-controller.php#L306) · [`get_calendar_events`](../../includes/class-rest-controller.php#L352) · [`get_sports`](../../includes/class-rest-controller.php#L468) · [`get_competitions`](../../includes/class-rest-controller.php#L477)

[`get_league_levels`](../../includes/class-rest-controller.php#L486) · [`get_seasons`](../../includes/class-rest-controller.php#L497) · [`get_event_types`](../../includes/class-rest-controller.php#L506) · [`create_calendar_event`](../../includes/class-rest-controller.php#L531) · [`can_edit_events`](../../includes/class-rest-controller.php#L678) · [`get_date_range_from_request`](../../includes/class-rest-controller.php#L689)

[`format_calendar_api_event`](../../includes/class-rest-controller.php#L750) · [`build_calendar_event_metadata`](../../includes/class-rest-controller.php#L771) · [`build_calendar_filter_metadata`](../../includes/class-rest-controller.php#L801) · [`get_terms_response`](../../includes/class-rest-controller.php#L881) · [`format_term_response`](../../includes/class-rest-controller.php#L907) · [`get_calendar_sport_colors`](../../includes/class-rest-controller.php#L923)

[`get_event_type_options`](../../includes/class-rest-controller.php#L944) · [`sanitize_event_type`](../../includes/class-rest-controller.php#L961) · [`sanitize_date_param`](../../includes/class-rest-controller.php#L974) · [`resolve_event_datetime`](../../includes/class-rest-controller.php#L987) · [`parse_event_datetime`](../../includes/class-rest-controller.php#L1017) · [`prepare_calendar_event_terms`](../../includes/class-rest-controller.php#L1035)

[`assign_calendar_event_terms`](../../includes/class-rest-controller.php#L1089)

### [includes/class-result-service.php](../../includes/class-result-service.php)

[`register`](../../includes/class-result-service.php#L40) · [`cron_schedules`](../../includes/class-result-service.php#L50) · [`ensure_sweep`](../../includes/class-result-service.php#L56) · [`outcomes`](../../includes/class-result-service.php#L63) · [`is_forfeit`](../../includes/class-result-service.php#L73) · [`result_is_public`](../../includes/class-result-service.php#L87)

[`stage`](../../includes/class-result-service.php#L108) · [`has_result`](../../includes/class-result-service.php#L132) · [`start_timestamp`](../../includes/class-result-service.php#L139) · [`validate_scores`](../../includes/class-result-service.php#L159) · [`can_finish_context`](../../includes/class-result-service.php#L185) · [`state_token`](../../includes/class-result-service.php#L221)

[`result_fingerprint`](../../includes/class-result-service.php#L230) · [`save`](../../includes/class-result-service.php#L250) · [`publish_due`](../../includes/class-result-service.php#L413) · [`publish_one`](../../includes/class-result-service.php#L438) · [`clear_schedule_on_status_change`](../../includes/class-result-service.php#L474)

### [includes/class-seeder.php](../../includes/class-seeder.php)

[`get_demo_slugs`](../../includes/class-seeder.php#L27) · [`is_demo_environment`](../../includes/class-seeder.php#L59) · [`plan_demo_data`](../../includes/class-seeder.php#L80) · [`is_term_type`](../../includes/class-seeder.php#L132) · [`find_existing`](../../includes/class-seeder.php#L143) · [`seed_demo_data`](../../includes/class-seeder.php#L172)

[`create_demo_data`](../../includes/class-seeder.php#L216) · [`get_demo_teams`](../../includes/class-seeder.php#L496) · [`get_demo_player_map`](../../includes/class-seeder.php#L542) · [`assert_absent`](../../includes/class-seeder.php#L583) · [`create_page`](../../includes/class-seeder.php#L597) · [`create_term`](../../includes/class-seeder.php#L610)

[`create_post`](../../includes/class-seeder.php#L637)

### [includes/class-settings.php](../../includes/class-settings.php)

[`register`](../../includes/class-settings.php#L35) · [`register_settings`](../../includes/class-settings.php#L45) · [`sanitize`](../../includes/class-settings.php#L135) · [`scoring_number_labels`](../../includes/class-settings.php#L222) · [`validate_rule_override`](../../includes/class-settings.php#L238) · [`maybe_flush_rewrites`](../../includes/class-settings.php#L275)

[`render_points_section`](../../includes/class-settings.php#L289) · [`render_display_section`](../../includes/class-settings.php#L298) · [`render_scheduling_section`](../../includes/class-settings.php#L307) · [`render_registration_section`](../../includes/class-settings.php#L316) · [`render_registration_documents`](../../includes/class-settings.php#L321) · [`render_number_field`](../../includes/class-settings.php#L345)

[`render_text_field`](../../includes/class-settings.php#L368) · [`render_checkbox_field`](../../includes/class-settings.php#L393) · [`get_tie_breaker_labels`](../../includes/class-settings.php#L412) · [`render_tie_breakers_field`](../../includes/class-settings.php#L421)

### [includes/class-shortcodes.php](../../includes/class-shortcodes.php)

[`__construct`](../../includes/class-shortcodes.php#L29) · [`register`](../../includes/class-shortcodes.php#L38) · [`league_table`](../../includes/class-shortcodes.php#L58) · [`sport_standings`](../../includes/class-shortcodes.php#L68) · [`team_list`](../../includes/class-shortcodes.php#L78) · [`team_roster`](../../includes/class-shortcodes.php#L88)

[`team_page`](../../includes/class-shortcodes.php#L98) · [`match_list`](../../includes/class-shortcodes.php#L108) · [`match_calendar`](../../includes/class-shortcodes.php#L118) · [`match_card`](../../includes/class-shortcodes.php#L128) · [`knockout_bracket`](../../includes/class-shortcodes.php#L138)

### [includes/class-sports-manager.php](../../includes/class-sports-manager.php)

[`register`](../../includes/class-sports-manager.php#L50) · [`get_definitions`](../../includes/class-sports-manager.php#L76) · [`get_definition`](../../includes/class-sports-manager.php#L333) · [`get_enabled_sport_slugs`](../../includes/class-sports-manager.php#L349) · [`get_enabled_sports`](../../includes/class-sports-manager.php#L380) · [`is_setup_required`](../../includes/class-sports-manager.php#L396)

[`update_enabled_sports`](../../includes/class-sports-manager.php#L406) · [`ensure_missing_enabled_terms`](../../includes/class-sports-manager.php#L430) · [`ensure_enabled_terms`](../../includes/class-sports-manager.php#L458) · [`register_term_meta`](../../includes/class-sports-manager.php#L467) · [`maybe_migrate_legacy_data`](../../includes/class-sports-manager.php#L487) · [`render_term_sport_field`](../../includes/class-sports-manager.php#L549)

[`render_term_sport_field_edit`](../../includes/class-sports-manager.php#L576) · [`save_term_sport_field`](../../includes/class-sports-manager.php#L603) · [`validate_term_sport`](../../includes/class-sports-manager.php#L635) · [`validate_rest_term_sport`](../../includes/class-sports-manager.php#L665) · [`render_term_sport_notices`](../../includes/class-sports-manager.php#L680) · [`require_term_sport_on_add`](../../includes/class-sports-manager.php#L697)

[`add_term_sport_column`](../../includes/class-sports-manager.php#L721) · [`render_term_sport_column`](../../includes/class-sports-manager.php#L734) · [`get_match_fields`](../../includes/class-sports-manager.php#L755) · [`get_all_match_meta_keys`](../../includes/class-sports-manager.php#L773) · [`get_menu_icon_data_uri`](../../includes/class-sports-manager.php#L791) · [`get_post_sport_slug`](../../includes/class-sports-manager.php#L803)

[`get_post_sport_label`](../../includes/class-sports-manager.php#L819) · [`get_icon_svg`](../../includes/class-sports-manager.php#L830)

### [includes/class-standings-service.php](../../includes/class-standings-service.php)

[`register`](../../includes/class-standings-service.php#L29) · [`get_rows`](../../includes/class-standings-service.php#L42) · [`get_diagnostics`](../../includes/class-standings-service.php#L175) · [`get_exclusion_reason`](../../includes/class-standings-service.php#L213) · [`apply_forfeit`](../../includes/class-standings-service.php#L249) · [`get_finished_matches`](../../includes/class-standings-service.php#L288)

[`build_match_query_args`](../../includes/class-standings-service.php#L297) · [`get_context_team_ids`](../../includes/class-standings-service.php#L362) · [`sort_rows`](../../includes/class-standings-service.php#L420)

### [includes/class-taxonomies.php](../../includes/class-taxonomies.php)

[`register`](../../includes/class-taxonomies.php#L27) · [`validate_rest_team_context`](../../includes/class-taxonomies.php#L59) · [`get_event_context`](../../includes/class-taxonomies.php#L108) · [`validate_event_context`](../../includes/class-taxonomies.php#L119) · [`validate_rest_event_context`](../../includes/class-taxonomies.php#L139) · [`prepare_editor_event_context`](../../includes/class-taxonomies.php#L166)

[`clear_editor_event_context`](../../includes/class-taxonomies.php#L224) · [`notice_editor_event_context`](../../includes/class-taxonomies.php#L229) · [`restore_editor_event_context`](../../includes/class-taxonomies.php#L239) · [`sanitize_editor_sport_terms`](../../includes/class-taxonomies.php#L246) · [`invalidate_season_meta_cache`](../../includes/class-taxonomies.php#L257) · [`save_rest_season_current`](../../includes/class-taxonomies.php#L265)

[`prepare_rest_season_current`](../../includes/class-taxonomies.php#L278) · [`sanitize_editor_context_terms`](../../includes/class-taxonomies.php#L295) · [`add_season_current_column`](../../includes/class-taxonomies.php#L362) · [`render_season_current_column`](../../includes/class-taxonomies.php#L376) · [`register_term_meta`](../../includes/class-taxonomies.php#L395) · [`render_season_current_add_field`](../../includes/class-taxonomies.php#L415)

[`render_season_current_edit_field`](../../includes/class-taxonomies.php#L434) · [`save_season_current_field`](../../includes/class-taxonomies.php#L457) · [`register_taxonomies`](../../includes/class-taxonomies.php#L489)

### [includes/class-template-loader.php](../../includes/class-template-loader.php)

[`__construct`](../../includes/class-template-loader.php#L29) · [`register`](../../includes/class-template-loader.php#L38) · [`register_block_templates`](../../includes/class-template-loader.php#L57) · [`template_include`](../../includes/class-template-loader.php#L82) · [`add_legacy_block_templates`](../../includes/class-template-loader.php#L112) · [`get_legacy_block_template`](../../includes/class-template-loader.php#L143)

[`should_use_block_templates`](../../includes/class-template-loader.php#L163) · [`get_block_template_definitions`](../../includes/class-template-loader.php#L174) · [`build_legacy_block_template`](../../includes/class-template-loader.php#L200) · [`get_block_template_content`](../../includes/class-template-loader.php#L227)

### [includes/helpers.php](../../includes/helpers.php)

[`defaults`](../../includes/helpers.php#L17) · [`league_level_definitions`](../../includes/helpers.php#L46) · [`ensure_default_league_levels`](../../includes/helpers.php#L58) · [`ensure_default_league_level_assignments`](../../includes/helpers.php#L81) · [`get_league_level_terms`](../../includes/helpers.php#L123) · [`sport_icon_definition`](../../includes/helpers.php#L166)

[`sport_icon_svg`](../../includes/helpers.php#L202) · [`ensure_portal_roles`](../../includes/helpers.php#L245) · [`can_manage_player_accounts`](../../includes/helpers.php#L295) · [`can_link_player_account`](../../includes/helpers.php#L300) · [`is_participant_account`](../../includes/helpers.php#L310) · [`public_collection_limit`](../../includes/helpers.php#L333)

[`public_collection_page`](../../includes/helpers.php#L336) · [`public_collection_date`](../../includes/helpers.php#L339) · [`add_user_role_if_missing`](../../includes/helpers.php#L352) · [`sanitize_user_id_list`](../../includes/helpers.php#L368) · [`get_team_manager_user_ids`](../../includes/helpers.php#L381) · [`sanitize_player_team_detail`](../../includes/helpers.php#L391)

[`sanitize_player_team_details`](../../includes/helpers.php#L415) · [`get_player_team_ids`](../../includes/helpers.php#L438) · [`get_player_team_details`](../../includes/helpers.php#L457) · [`get_player_team_detail`](../../includes/helpers.php#L490) · [`sync_player_legacy_team_meta`](../../includes/helpers.php#L503) · [`set_player_team_detail`](../../includes/helpers.php#L552)

[`set_player_team_ids`](../../includes/helpers.php#L577) · [`reconcile_roster_additions`](../../includes/helpers.php#L608) · [`add_player_team_id`](../../includes/helpers.php#L641) · [`remove_player_team_id`](../../includes/helpers.php#L655) · [`player_has_team`](../../includes/helpers.php#L676) · [`get_team_member_player_ids`](../../includes/helpers.php#L692)

[`get_team_roster_player_posts`](../../includes/helpers.php#L743) · [`get_settings`](../../includes/helpers.php#L787) · [`get_setting`](../../includes/helpers.php#L804) · [`is_captain_registration_enabled`](../../includes/helpers.php#L819) · [`is_player_registration_enabled`](../../includes/helpers.php#L828) · [`get_registration_email`](../../includes/helpers.php#L837)

[`is_registration_email_allowed`](../../includes/helpers.php#L855) · [`assign_player_to_team`](../../includes/helpers.php#L877) · [`ensure_player_team_details_migration`](../../includes/helpers.php#L915) · [`get_join_request_level_id`](../../includes/helpers.php#L1005) · [`get_team_manager_emails`](../../includes/helpers.php#L1023) · [`send_registration_email`](../../includes/helpers.php#L1045)

[`bool_to_int`](../../includes/helpers.php#L1092) · [`resolve_post_id`](../../includes/helpers.php#L1103) · [`rule_keys`](../../includes/helpers.php#L1151) · [`tie_breaker_keys`](../../includes/helpers.php#L1160) · [`sanitize_rule_override`](../../includes/helpers.php#L1170) · [`get_rule_overrides`](../../includes/helpers.php#L1208)

[`set_rule_override`](../../includes/helpers.php#L1244) · [`get_effective_rules`](../../includes/helpers.php#L1278) · [`get_term_sport_slug`](../../includes/helpers.php#L1324) · [`get_current_season_map`](../../includes/helpers.php#L1334) · [`get_legacy_current_season_ids`](../../includes/helpers.php#L1355) · [`flush_current_season_cache`](../../includes/helpers.php#L1380)

[`get_current_season_id`](../../includes/helpers.php#L1397) · [`set_current_season`](../../includes/helpers.php#L1438) · [`clear_current_season`](../../includes/helpers.php#L1490) · [`is_current_season`](../../includes/helpers.php#L1515) · [`resolve_season_context`](../../includes/helpers.php#L1537) · [`resolve_admin_season_choice`](../../includes/helpers.php#L1559)

[`resolve_term_id`](../../includes/helpers.php#L1578) · [`format_match_datetime`](../../includes/helpers.php#L1606) · [`build_match_title`](../../includes/helpers.php#L1633) · [`get_post_image`](../../includes/helpers.php#L1659) · [`get_post_options`](../../includes/helpers.php#L1680) · [`get_term_options`](../../includes/helpers.php#L1705)

[`get_post_primary_term_id`](../../includes/helpers.php#L1734) · [`get_post_primary_term_slug`](../../includes/helpers.php#L1751) · [`get_post_league_level_slug`](../../includes/helpers.php#L1767) · [`get_post_league_level_label`](../../includes/helpers.php#L1779) · [`get_term_ids_by_sport`](../../includes/helpers.php#L1802) · [`score_to_int`](../../includes/helpers.php#L1833)

[`has_score`](../../includes/helpers.php#L1843) · [`frontend_post_statuses`](../../includes/helpers.php#L1852) · [`can_view_league_post`](../../includes/helpers.php#L1864) · [`team_profile_url`](../../includes/helpers.php#L1885) · [`db_lock_name`](../../includes/helpers.php#L1896) · [`acquire_db_lock`](../../includes/helpers.php#L1911)

[`release_db_lock`](../../includes/helpers.php#L1925) · [`object_term_saved`](../../includes/helpers.php#L1943) · [`sport_accent_color`](../../includes/helpers.php#L1957) · [`render_match_card`](../../includes/helpers.php#L1988)

## Browser JavaScript

### [assets/js/admin.js](../../assets/js/admin.js)

[`enhance`](../../assets/js/admin.js#L11) · [`filter`](../../assets/js/admin.js#L42) · [`selectAll`](../../assets/js/admin.js#L71) · [`records`](../../assets/js/admin.js#L77) · [`sync`](../../assets/js/admin.js#L82) · [`listSportFilter`](../../assets/js/admin.js#L103)

[`resultPreview`](../../assets/js/admin.js#L113) · [`valid`](../../assets/js/admin.js#L121) · [`text`](../../assets/js/admin.js#L128) · [`update`](../../assets/js/admin.js#L131) · [`posterField`](../../assets/js/admin.js#L159) · [`set`](../../assets/js/admin.js#L169)

[`init`](../../assets/js/admin.js#L194)

### [assets/js/blocks.js](../../assets/js/blocks.js)

[`withBlankOption`](../../assets/js/blocks.js#L19) · [`filterBySport`](../../assets/js/blocks.js#L24) · [`renderContextControls`](../../assets/js/blocks.js#L34) · [`renderPanel`](../../assets/js/blocks.js#L88) · [`CalendarPreview`](../../assets/js/blocks.js#L103) · [`initialize`](../../assets/js/blocks.js#L110)

[`renderPreview`](../../assets/js/blocks.js#L124)

### [assets/js/calendar.js](../../assets/js/calendar.js)

[`pad`](../../assets/js/calendar.js#L11) · [`dayKeyFromDate`](../../assets/js/calendar.js#L15) · [`dayKey`](../../assets/js/calendar.js#L19) · [`monthKey`](../../assets/js/calendar.js#L23) · [`parseDay`](../../assets/js/calendar.js#L27) · [`parseWallClock`](../../assets/js/calendar.js#L34)

[`addDays`](../../assets/js/calendar.js#L51) · [`startOfWeekDate`](../../assets/js/calendar.js#L57) · [`sameDay`](../../assets/js/calendar.js#L64) · [`el`](../../assets/js/calendar.js#L68) · [`button`](../../assets/js/calendar.js#L82) · [`sprintf`](../../assets/js/calendar.js#L88)

[`formatDateKey`](../../assets/js/calendar.js#L92) · [`formatShortDate`](../../assets/js/calendar.js#L99) · [`isFutureOrToday`](../../assets/js/calendar.js#L103) · [`cleanFilename`](../../assets/js/calendar.js#L107) · [`escapeIcsText`](../../assets/js/calendar.js#L111) · [`formatIcsDate`](../../assets/js/calendar.js#L119)

[`init`](../../assets/js/calendar.js#L123) · [`normalizeEvents`](../../assets/js/calendar.js#L144) · [`filteredEvents`](../../assets/js/calendar.js#L229) · [`eventsForDay`](../../assets/js/calendar.js#L249) · [`eventsForMonth`](../../assets/js/calendar.js#L256) · [`isMobileCalendar`](../../assets/js/calendar.js#L261)

[`defaultMobileMonthDay`](../../assets/js/calendar.js#L266) · [`applyResponsiveState`](../../assets/js/calendar.js#L281) · [`setActiveButtons`](../../assets/js/calendar.js#L301) · [`setChipState`](../../assets/js/calendar.js#L309) · [`eventAccent`](../../assets/js/calendar.js#L317) · [`statusBadge`](../../assets/js/calendar.js#L321)

[`eventMetaText`](../../assets/js/calendar.js#L330) · [`buildEventCard`](../../assets/js/calendar.js#L356) · [`countLabel`](../../assets/js/calendar.js#L421) · [`setPanelCount`](../../assets/js/calendar.js#L427) · [`renderPanel`](../../assets/js/calendar.js#L439) · [`renderMonth`](../../assets/js/calendar.js#L496)

[`groupEventsByDay`](../../assets/js/calendar.js#L569) · [`renderList`](../../assets/js/calendar.js#L580) · [`visibleHours`](../../assets/js/calendar.js#L628) · [`hourLabel`](../../assets/js/calendar.js#L647) · [`eventBlockPosition`](../../assets/js/calendar.js#L659) · [`layoutTimedEvents`](../../assets/js/calendar.js#L675)

[`closeCluster`](../../assets/js/calendar.js#L687) · [`appendTimedEvents`](../../assets/js/calendar.js#L715) · [`buildTimedEventBlock`](../../assets/js/calendar.js#L721) · [`renderWeek`](../../assets/js/calendar.js#L750) · [`renderDay`](../../assets/js/calendar.js#L800) · [`updateRangeLabel`](../../assets/js/calendar.js#L824)

[`render`](../../assets/js/calendar.js#L845) · [`shiftRange`](../../assets/js/calendar.js#L892) · [`addPoster`](../../assets/js/calendar.js#L914) · [`show`](../../assets/js/calendar.js#L950) · [`hide`](../../assets/js/calendar.js#L957) · [`openDialog`](../../assets/js/calendar.js#L967)

[`addDetail`](../../assets/js/calendar.js#L1001) · [`closeDialog`](../../assets/js/calendar.js#L1082) · [`googleCalendarUrl`](../../assets/js/calendar.js#L1098) · [`icsUrl`](../../assets/js/calendar.js#L1112) · [`visibleScope`](../../assets/js/calendar.js#L1150) · [`ensureVisibleRange`](../../assets/js/calendar.js#L1159)

[`showPageProgress`](../../assets/js/calendar.js#L1170) · [`refreshLoadedFilters`](../../assets/js/calendar.js#L1184) · [`loadCalendarPage`](../../assets/js/calendar.js#L1209) · [`applySearch`](../../assets/js/calendar.js#L1326) · [`onKeydown`](../../assets/js/calendar.js#L1351) · [`trapDialogFocus`](../../assets/js/calendar.js#L1373)

[`onReady`](../../assets/js/calendar.js#L1409)

### [assets/js/portal.js](../../assets/js/portal.js)

[`selectedOptionText`](../../assets/js/portal.js#L4) · [`syncTeamSelect`](../../assets/js/portal.js#L12) · [`initJoinRequestForm`](../../assets/js/portal.js#L77) · [`syncPlayerSportPreferenceRow`](../../assets/js/portal.js#L87) · [`filterOnboardingTeams`](../../assets/js/portal.js#L104) · [`syncOnboardingSportRow`](../../assets/js/portal.js#L147)

[`storageKey`](../../assets/js/portal.js#L181) · [`draftElements`](../../assets/js/portal.js#L188) · [`saveDraft`](../../assets/js/portal.js#L199) · [`restoreDraft`](../../assets/js/portal.js#L225) · [`clearCompletedDraft`](../../assets/js/portal.js#L250) · [`hasOnboardingValidationNotice`](../../assets/js/portal.js#L262)

[`clearSuccessfulDrafts`](../../assets/js/portal.js#L286) · [`hasSelectedSport`](../../assets/js/portal.js#L305) · [`validateStep`](../../assets/js/portal.js#L309) · [`addReviewItem`](../../assets/js/portal.js#L343) · [`buildReview`](../../assets/js/portal.js#L358) · [`showStep`](../../assets/js/portal.js#L405)

[`initOnboarding`](../../assets/js/portal.js#L437)
