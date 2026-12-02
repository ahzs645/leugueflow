# LeagueFlow WordPress function catalog

Use the [tutorials](README.md) to follow a workflow and the [source
index](FUNCTION-INDEX.md) to locate a named implementation. The tables below
trace WordPress entry points to their LeagueFlow callbacks.

## Plugin lifecycle and records

WordPress loads `leagueflow.php`, registers `Activator::activate`, and calls
`leagueflow()->register()` on `plugins_loaded`. `Post_Types::register_post_types`
registers `lf_team`, `lf_player`, `lf_match`, `lf_calendar_event` and
`lf_join_request`. `Taxonomies::register_taxonomies` registers `lf_sport`,
`lf_league_level`, `lf_competition` and `lf_season`. The player and request
post types are private directories with protected native REST access. The
uninstall entry point calls `Activator::cleanup` with its cleanup setting.
[Bootstrap](../../leagueflow.php) · [Plugin modules](../../includes/class-plugin.php) · [Post types](../../includes/class-post-types.php) · [Taxonomies](../../includes/class-taxonomies.php) · [Uninstall](../../uninstall.php)

## Block and shortcode callbacks

| Block in the editor | Shortcode | Render callback |
| --- | --- | --- |
| League Table (`leagueflow/league-table`) | `[league_table]` | `Renderer::render_league_table` |
| Sport Standings (`leagueflow/sport-standings`) | `[sport_standings]` | `Renderer::render_sport_standings` |
| Team List (`leagueflow/team-list`) | `[team_list]` | `Renderer::render_team_list` |
| Team Roster (`leagueflow/team-roster`) | `[team_roster]` | `Renderer::render_team_roster` |
| Match List (`leagueflow/match-list`) | `[match_list]` | `Renderer::render_match_list` |
| Match Card (`leagueflow/match-card`) | `[match_card]` | `Renderer::render_match_card` |
| Sports Calendar (`leagueflow/match-calendar`) | `[match_calendar]`, `[sports_calendar]` | `Renderer::render_match_calendar` |
| Knockout Bracket (`leagueflow/knockout-bracket`) | `[knockout_bracket]` | `Renderer::render_knockout_bracket` |
| LeagueFlow Portal (`leagueflow/portal`) | `[leagueflow_portal]` | `Portal::render_portal_block` / `render_portal` |
| | `[team_page]` | `Renderer::render_team_page` |
| | `[match_archive]` | `Renderer::render_match_archive` |
| | `[leagueflow_referee]` | `Referee::render` |

[Block registrations](../../includes/class-blocks.php) · [Block metadata](../../blocks) · [Shortcodes](../../includes/class-shortcodes.php) · [Renderer](../../includes/class-renderer.php) · [Portal](../../includes/class-portal.php) · [Referee](../../includes/class-referee.php)

## REST routes

The paths are relative to `/wp-json/leagueflow/v1`. The GET collections apply
record visibility rules and route-specific filters.

| Method and path | Callback | Access or purpose |
| --- | --- | --- |
| GET `/standings` | `Rest_Controller::get_standings` | Public sport and league tables |
| GET `/matches` | `Rest_Controller::get_matches` | Public fixtures and results |
| GET `/teams` | `Rest_Controller::get_teams` | Team directory for users with `edit_posts` |
| GET `/bracket` | `Rest_Controller::get_bracket` | Public knockout rounds |
| GET `/availability` | `Rest_Controller::get_availability` | RSVP counts for a visible match; linked players also see their own status |
| GET `/events`, `/calendar/events` | `Rest_Controller::get_calendar_events` | Public, paginated calendar |
| POST `/calendar/events`, `/events/create-calendar-event` | `Rest_Controller::create_calendar_event` | Calendar Event creation with capability checks |
| GET `/sports` | `Rest_Controller::get_sports` | Enabled sport data |
| GET `/competitions` | `Rest_Controller::get_competitions` | Competition terms |
| GET `/league-levels` | `Rest_Controller::get_league_levels` | League level terms |
| GET `/seasons` | `Rest_Controller::get_seasons` | Season terms |
| GET `/event-types` | `Rest_Controller::get_event_types` | Calendar Event types |
| GET `/match-events`, `/match-results` | `Public_Matches_API::get_collection` | Public schedule and finished-result feeds |

[REST registrations](../../includes/class-rest-controller.php) · [Dedicated feed registrations](../../includes/class-public-matches-api.php) · [Feed contract](../PUBLIC-MATCH-API.md)

## Admin actions, portal and results

| WordPress action | Callback | Workflow |
| --- | --- | --- |
| `save_post_lf_team`, `save_post_lf_player`, `save_post_lf_match`, `save_post_lf_calendar_event` | `Admin::save_team_meta`, `save_player_meta`, `save_match_meta`, `save_calendar_event_meta` | Native record editing |
| `admin_post_leagueflow_save_sports`, `admin_post_leagueflow_save_rule_override` | `Admin::handle_save_sports`, `handle_save_rule_override` | Sport setup and scoring rules |
| `admin_post_leagueflow_mapping_preview`, `admin_post_leagueflow_mapping_apply` | `Admin_Setup::handle_preview`, `handle_apply` | Assign missing competition or season |
| `admin_post_leagueflow_generate_fixtures`, `admin_post_leagueflow_auto_schedule_matches` | `Admin::handle_generate_fixtures`, `handle_auto_schedule_matches` | Generate matches and reserve time slots |
| `admin_post_leagueflow_save_field_availability`, `admin_post_leagueflow_delete_field_availability` | `Admin::handle_save_field_availability`, `handle_delete_field_availability` | Maintain venue availability windows |
| `admin_post_leagueflow_request_action`, `admin_post_leagueflow_reconcile_requests` | `Admin_Requests::handle_action`, `handle_reconcile` | Review requests and reconcile already-placed players |
| `admin_post_leagueflow_assign_placement` | `Admin::handle_assign_placement` | Compatibility handler for placement assignments |
| `admin_post_leagueflow_portal` | `Portal::handle_form_submission` | Player and team manager forms, including registration, requests and availability |
| `admin_post_leagueflow_referee_access`, `admin_post_leagueflow_referee_result` | `Referee::handle_access_change`, `handle_submission` | Referee access and result reporting |
| `admin_post_leagueflow_result_action`, `admin_post_leagueflow_result_bulk` | `Admin_Results::handle_action`, `handle_bulk` | Staff result review and publication |
| `leagueflow_publish_due_results`, `leagueflow_publish_result` | `Result_Service::publish_due`, `publish_one` | WP-Cron publication |
| `admin_post_leagueflow_seed_demo`, `admin_post_leagueflow_export_players` | `Admin::handle_seed_demo`, `handle_export_players` | Local demo seed and staff roster export |
| `wp leagueflow results finish-scored --user=admin --dry-run` | `CLI::finish_scored` | Preview publication of eligible scored matches |

[Admin hooks](../../includes/class-admin.php) · [Setup hooks](../../includes/class-admin-setup.php) · [Request actions](../../includes/class-admin-requests.php) · [Results hooks](../../includes/class-admin-results.php) · [Result service](../../includes/class-result-service.php) · [WP-CLI](../../includes/class-cli.php)

## Plugin actions and filters

| Hook | Data or effect |
| --- | --- |
| Action `leagueflow_match_status_changed` | Match ID, new status and old status |
| Action `leagueflow_match_result_saved` | Match ID after a successful result save |
| Action `leagueflow_referee_result_submitted` | Match ID and referee’s WordPress user ID after a referee finalizes the result |
| Action `leagueflow_roster_memberships_added` | Player ID, added team IDs, and the source/request context after a supported roster change |
| Action `leagueflow_player_profiles_cleared_for_deleted_user` | Deleted WordPress user ID, affected player IDs and deleted user object |
| Filter `leagueflow_registration_email_allowed` | Registration decision and candidate email |
| Filter `leagueflow_team_profile_url` | Team profile URL and team post ID |
| Filter `leagueflow_calendar_sport_colors` | Sport-slug to colour mapping |
| Filter `leagueflow_portal_logged_out_html` | Default logged-out markup and Portal URL |
| Filter `leagueflow_autocreate_player_id` | Player creation override, current user and email |
| Filter `leagueflow_use_block_templates` | Whether to use the supplied templates for block themes |
| Filter `leagueflow_allow_demo_data` | Whether the current environment may offer demo data |
| Filters `leagueflow_mapping_lock_timeout` and `leagueflow_request_lock_timeout` | Mapping and request lock wait times |

[Match status](../../includes/class-match-status.php) · [Result service](../../includes/class-result-service.php) · [Common helpers](../../includes/helpers.php) · [Portal](../../includes/class-portal.php) · [Template loader](../../includes/class-template-loader.php) · [Seeder](../../includes/class-seeder.php) · [Mapping](../../includes/class-admin-setup.php) · [Request service](../../includes/class-join-request-service.php)
