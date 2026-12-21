import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '0155e97a8c945b57baff7b4282837d99': {
                        table: 'sn_aia_usecase'
                        id: '0155e97a8c945b57baff7b4282837d99'
                    }
                    '13f52d2187ed5fd79471448d507e3e1c': {
                        table: 'sn_aia_agent'
                        id: '13f52d2187ed5fd79471448d507e3e1c'
                    }
                    '3611b5636c4c5e15a25f982f2d056d8c': {
                        table: 'sys_script_include'
                        id: '3611b5636c4c5e15a25f982f2d056d8c'
                    }
                    'assistant-access': {
                        table: 'sys_security_acl'
                        id: 'b4f82e8de1bc49d88981b35a963d9046'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '332a86800c274ea88014507e7ec76443'
                    }
                    decide: {
                        table: 'sys_ws_operation'
                        id: 'b6ec4cba6eaa45faa23d7e0de798fde1'
                    }
                    'decision-api': {
                        table: 'sys_ws_definition'
                        id: 'b634a51be71646f29f67322266bc2f1a'
                    }
                    dispatch: {
                        table: 'sys_script'
                        id: '223e1cf56b404ae4a029b9477e0d0da6'
                    }
                    engine: {
                        table: 'sys_script_include'
                        id: 'ce28226fd1574fc599fa8f5f182893f8'
                    }
                    gateway: {
                        table: 'sys_rest_message'
                        id: '4394af6012f947bf942747c2f3cc2011'
                    }
                    initialize: {
                        table: 'sys_script'
                        id: '1099423d3ce4467c8ac01b6d8b7ce659'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: 'eebbc38321b1405e8dd43b4bd2a9012b'
                    }
                    launch: {
                        table: 'sys_app_module'
                        id: '9b2170d8326443238ebf16671912c90f'
                    }
                    list: {
                        table: 'sys_app_module'
                        id: 'fbfe5726951744e2a8ae1cd7910c8a91'
                    }
                    lookup: {
                        table: 'sys_ws_operation'
                        id: '0a669c06d0a5482784ddfb1f528ce428'
                    }
                    menu: {
                        table: 'sys_app_application'
                        id: '8dc40554c0ab4be5afa7a73f38697ce1'
                    }
                    'no-delete': {
                        table: 'sys_security_acl'
                        id: 'bd40d22fe86d41b3983e64ae2dbd16cb'
                    }
                    'no-edit': {
                        table: 'sys_security_acl'
                        id: 'ae71f5f34e064dbbbcfaead0cd8891b0'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: 'afe5a0abdbfe49d890607cee28664291'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '7b91b4268f7f41458e2e77978b7b88d2'
                    }
                    'page-access': {
                        table: 'sys_security_acl'
                        id: 'a98bb62ec5934aadb81497ec5542b4d7'
                    }
                    protocol: {
                        table: 'sys_ws_operation'
                        id: '56effa5b9ba34c6d8aa06942c5d039c3'
                    }
                    'review-create': {
                        table: 'sys_security_acl'
                        id: '08b3610f805e4b4fab48c7aedc900161'
                    }
                    'review-delete': {
                        table: 'sys_security_acl'
                        id: 'bf3cd2a46e8a4ddd831fa5e36b1c50e2'
                    }
                    'review-read': {
                        table: 'sys_security_acl'
                        id: '34f3f06c4a524dbcb3b1979b0307ebeb'
                    }
                    'review-write': {
                        table: 'sys_security_acl'
                        id: '896485fc66b14c78906512f283e70f2a'
                    }
                    'run-create': {
                        table: 'sys_security_acl'
                        id: '84cb2cd1bb9f41fca83c214872ff294e'
                    }
                    'run-delete': {
                        table: 'sys_security_acl'
                        id: '7b8eba98d2c24272bddc28b029c41200'
                    }
                    'run-read': {
                        table: 'sys_security_acl'
                        id: '53c571bd2e274d289255f43212d9c6f3'
                    }
                    'run-write': {
                        table: 'sys_security_acl'
                        id: '3a122d573e904fdab451648ed970ce8b'
                    }
                    scorecard: {
                        table: 'sys_script_include'
                        id: 'b4dd2ba21619486381fc292852f36e90'
                    }
                    src_server_agent_server_js: {
                        table: 'sys_module'
                        id: '2b001aa454ca4dc4a330f1e7c180e44c'
                    }
                    src_server_DecisionLookup_server_js: {
                        table: 'sys_module'
                        id: '3e2c1dfc61b642629e15cc5cf0bca44e'
                    }
                    src_server_dispatch_server_js: {
                        table: 'sys_module'
                        id: '81eeba6659c840c2888a7c87aa51e8f5'
                    }
                    src_server_engine_server_js: {
                        table: 'sys_module'
                        id: 'ddddabc37e42470cb347d9b995826251'
                    }
                    src_server_lookup_server_js: {
                        table: 'sys_module'
                        id: 'e97c24ad61a1408b849091ce8d684718'
                    }
                    src_server_mcp_server_js: {
                        table: 'sys_module'
                        id: '10718974680d404bbbfa60046285cd8b'
                    }
                    src_server_run_server_js: {
                        table: 'sys_module'
                        id: 'e7b40eedecbe4d4297d1ea8bc9e075ab'
                    }
                    src_server_scorecard_server_js: {
                        table: 'sys_module'
                        id: '04aadd7b33ec4f26b4abde648d804d76'
                    }
                    submit: {
                        table: 'sys_security_acl'
                        id: '51607e120e6942958b97ea554b85b5d5'
                    }
                    'workflow-access': {
                        table: 'sys_security_acl'
                        id: 'cad51f7e6e7644648c978ec4975c6421'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '0017b4a8b88f42ecb9aab98a3db67b56'
                        key: {
                            name: 'x_snc_lp_intel_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '082c8013d1774c0bb7b11f3ba5c3b736'
                        key: {
                            name: 'x_snc_lp_intel_review'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '08d4352dc06b4b7798d866e61c8e9a97'
                        key: {
                            name: 'x_snc_lp_intel_review'
                            element: 'reviewer_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: '1699a97c15364d91aee59780fa394c5a'
                        key: {
                            agent: '13f52d2187ed5fd79471448d507e3e1c'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '18500ae19bee4e4bb358b8621164ed50'
                        key: {
                            name: 'x_snc_lp_intel_review'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '19e0ad1022bf4565b975920727257390'
                        key: {
                            sys_security_acl: 'afe5a0abdbfe49d890607cee28664291'
                            sys_user_role: {
                                id: '7ab73ff031bb41c9a112f7099fd6aeaa'
                                key: {
                                    name: 'x_snc_lp_intel.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '245aaac9762743a795e5b26afbbc4a3c'
                        key: {
                            name: 'x_snc_lp_intel_run'
                            element: 'snapshot'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '261be485699e4bb7a88aa87e38ccc809'
                        key: {
                            target_id: '0155e97a8c945b57baff7b4282837d99'
                            version_name: 'Read-only analysis'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '2911f5498fdc43849e5fdf0b5789fb03'
                        key: {
                            name: 'x_snc_lp_intel_request'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2b2f46dbe74e4bdf9a6090c8d5868818'
                        key: {
                            sys_security_acl: 'a98bb62ec5934aadb81497ec5542b4d7'
                            sys_user_role: {
                                id: '7ab73ff031bb41c9a112f7099fd6aeaa'
                                key: {
                                    name: 'x_snc_lp_intel.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2c3b24a170a642dfb4ba87f6fdfa41ba'
                        key: {
                            name: 'x_snc_lp_intel_review'
                            element: 'verdict'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2f1aaad1f8594366b9122c2c354cc3a3'
                        key: {
                            name: 'x_snc_lp_intel_run'
                            element: 'key_id'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '2f82e3f95ecc4dbea3939e974536a4aa'
                        key: {
                            endpoint: 'x_snc_lp_intel_workbench.do'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '360bf16c69d44ec2b41b346a202cf80b'
                        key: {
                            name: 'x_snc_lp_intel_request'
                            element: 'payload'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3aa8b51979924cb9974ac68d6799c53a'
                        key: {
                            name: 'x_snc_lp_intel_review'
                            element: 'verdict'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3c391404c50840bca7213fdb292608fa'
                        key: {
                            name: 'x_snc_lp_intel_request'
                            element: 'stage'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3d0c17d37268407dbfc5d6a7b8796baa'
                        key: {
                            sys_security_acl: 'eebbc38321b1405e8dd43b4bd2a9012b'
                            sys_user_role: {
                                id: '6514107f0eb541c8ad7ce3c6e79628a7'
                                key: {
                                    name: 'x_snc_lp_intel.reviewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '3e92dc717f0049ddbe5ce2f0f8a9d3c9'
                        key: {
                            application_file: '2f82e3f95ecc4dbea3939e974536a4aa'
                            source_artifact: 'd2cd768cdbc941d9bb834a04170564d0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '40858aa6b418419cae825795543e1bac'
                        key: {
                            name: 'x_snc_lp_intel_run'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '4253d36b082a487d8f8e9c000c0e0233'
                        key: {
                            name: 'x_snc_lp_intel_review'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '47d91e662fa54ab284334d30ac283710'
                        key: {
                            name: 'x_snc_lp_intel_run'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4ccfc5037b2b4b5483e2602c0d701741'
                        key: {
                            name: 'x_snc_lp_intel_request'
                            element: 'outcome'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '4e90a4496b8c4fd69c0fbd7670bf5035'
                        key: {
                            agent: '0155e97a8c945b57baff7b4282837d99'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '5fc76318c47d49f782d83b500ac91076'
                        key: {
                            agent: '13f52d2187ed5fd79471448d507e3e1c'
                            tool: '771554091a2840cea52105f7a186ab38'
                            name: 'x_snc_lp_intel_evaluate'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '6370e8355a1645ae89ba3cf499ec6cc3'
                        key: {
                            application_file: 'a7b594b89f51484c8dfe41f6d6a2fa86'
                            source_artifact: 'd2cd768cdbc941d9bb834a04170564d0'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '6514107f0eb541c8ad7ce3c6e79628a7'
                        key: {
                            name: 'x_snc_lp_intel.reviewer'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '698c39e385e64115b817a5bb0a80ff21'
                        key: {
                            sys_security_acl: 'cad51f7e6e7644648c978ec4975c6421'
                            sys_user_role: {
                                id: '7ab73ff031bb41c9a112f7099fd6aeaa'
                                key: {
                                    name: 'x_snc_lp_intel.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_usecase_config_override'
                        id: '6b96fe6da1c9468d8f3dcea5c3f9f794'
                        key: {
                            usecase_configuration: '0155e97a8c945b57baff7b4282837d99'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6e254041aa68481185dc4fe37c77d89b'
                        key: {
                            name: 'x_snc_lp_intel_review'
                            element: 'run_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '771554091a2840cea52105f7a186ab38'
                        key: {
                            name: 'x_snc_lp_intel_evaluate'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '7ab73ff031bb41c9a112f7099fd6aeaa'
                        key: {
                            name: 'x_snc_lp_intel.requester'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7e390845c3fa4df3ae3ab1c7701564ee'
                        key: {
                            sys_security_acl: 'b4f82e8de1bc49d88981b35a963d9046'
                            sys_user_role: {
                                id: '7ab73ff031bb41c9a112f7099fd6aeaa'
                                key: {
                                    name: 'x_snc_lp_intel.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7feead7425a1456e8db0726d25d2074b'
                        key: {
                            name: 'x_snc_lp_intel_review'
                            element: 'reviewer_id'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '8b8390b84843467ea31906222acc64db'
                        key: {
                            target_id: '13f52d2187ed5fd79471448d507e3e1c'
                            version_name: 'Evidence policy'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8d4edac405924dabb7b7ea51910c363d'
                        key: {
                            name: 'x_snc_lp_intel_request'
                            element: 'trace_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '939a2fc903db40eca4dae3db87324f0c'
                        key: {
                            name: 'x_snc_lp_intel/main'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '94bc02158cda408fb7cc647bdf5b43a3'
                        key: {
                            name: 'x_snc_lp_intel_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '9ace85b2e9b24f3c88c57afc06ca505d'
                        key: {
                            name: 'x_snc_lp_intel/vendor-react-dom--37d902c4.js.map'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9cb5f70163224c7fa11b5d915f0bc4d2'
                        key: {
                            name: 'x_snc_lp_intel_run'
                            element: 'owner_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: 'a0e9e4e2be384b33998511b5df01eaa2'
                        key: {
                            agent: '13f52d2187ed5fd79471448d507e3e1c'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a1d0898efb5d4d9894c3eeeb74da19ea'
                        key: {
                            name: 'x_snc_lp_intel_run'
                            element: 'snapshot'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a35683e61d7942fa83a31ff41f57d6d0'
                        key: {
                            name: 'x_snc_lp_intel_review'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'a409aa055aa042ed9b577a935e6f94c2'
                        key: {
                            name: 'x_snc_lp_intel_request'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a5ff859cd0bf494390bf27f7b9d2db97'
                        key: {
                            sys_security_acl: 'eebbc38321b1405e8dd43b4bd2a9012b'
                            sys_user_role: {
                                id: '7ab73ff031bb41c9a112f7099fd6aeaa'
                                key: {
                                    name: 'x_snc_lp_intel.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'a7b594b89f51484c8dfe41f6d6a2fa86'
                        key: {
                            name: 'x_snc_lp_intel/vendor-react-dom--37d902c4'
                        }
                    },
                    {
                        table: 'sys_rest_message_fn'
                        id: 'a80a5c8199304aff8c714fd305baecdb'
                        key: {
                            rest_message: '4394af6012f947bf942747c2f3cc2011'
                            function_name: 'submit'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a99dfd3ca20e4cb290426e9d99a80167'
                        key: {
                            name: 'x_snc_lp_intel_request'
                            element: 'stage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b47a775bbd5b4f6c878e138d39e5656b'
                        key: {
                            name: 'x_snc_lp_intel_request'
                            element: 'payload'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'b48e4c57ff294499b08cb2bc0529dc8d'
                        key: {
                            application_file: 'e174ee920eaf4384ac9cd874df33a7f0'
                            source_artifact: 'd2cd768cdbc941d9bb834a04170564d0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b74cd8c009ab47439bf6c5860f029cc0'
                        key: {
                            name: 'x_snc_lp_intel_run'
                            element: 'result_json'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'bc50f69779c24832b755aa8f4085a6ea'
                        key: {
                            application_file: '939a2fc903db40eca4dae3db87324f0c'
                            source_artifact: 'd2cd768cdbc941d9bb834a04170564d0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c4f49746be6d4720b321dcb2b9202011'
                        key: {
                            name: 'x_snc_lp_intel_request'
                            element: 'outcome'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cbdc6e28bc624d3a87889086c733b5fa'
                        key: {
                            name: 'x_snc_lp_intel_run'
                            element: 'owner_id'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cedb8eeb949942f4bada89e57a61e6c8'
                        key: {
                            sys_security_acl: '51607e120e6942958b97ea554b85b5d5'
                            sys_user_role: {
                                id: '7ab73ff031bb41c9a112f7099fd6aeaa'
                                key: {
                                    name: 'x_snc_lp_intel.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_team'
                        id: 'd02f4d9981724d419e4cb91fba0170cd'
                        key: {
                            name: 'Enterprise Data Intelligence Reviewers'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd12f7eed5a9b405aad2916da7eaaae50'
                        key: {
                            name: 'x_snc_lp_intel_run'
                            element: 'result_json'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: 'd2cd768cdbc941d9bb834a04170564d0'
                        key: {
                            name: 'x_snc_lp_intel_workbench.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'd6041481244f42c6b870e9360d7897bf'
                        key: {
                            name: 'x_snc_lp_intel_run'
                        }
                    },
                    {
                        table: 'sn_aia_team_member'
                        id: 'de4792ba8dc345e2b36f7263cfc4f2cf'
                        key: {
                            agent: '13f52d2187ed5fd79471448d507e3e1c'
                            team: {
                                id: 'd02f4d9981724d419e4cb91fba0170cd'
                                key: {
                                    name: 'Enterprise Data Intelligence Reviewers'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'df8ed6f5cf13405e87bf106adb918664'
                        key: {
                            name: 'x_snc_lp_intel_review'
                            element: 'run_id'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e017162edc1d492a875c3055ea589178'
                        key: {
                            name: 'x_snc_lp_intel_request'
                            element: 'trace_id'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'e16ef4314f704cf0a52072d726ae3279'
                        key: {
                            application_file: '9ace85b2e9b24f3c88c57afc06ca505d'
                            source_artifact: 'd2cd768cdbc941d9bb834a04170564d0'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'e174ee920eaf4384ac9cd874df33a7f0'
                        key: {
                            name: 'x_snc_lp_intel/main.js.map'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e42b47e5de374d3992ce9e240abd1e1d'
                        key: {
                            name: 'x_snc_lp_intel_run'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fb280881fda34b9e8bd2ab36d8830467'
                        key: {
                            name: 'x_snc_lp_intel_run'
                            element: 'key_id'
                            language: 'en'
                        }
                    },
                ]
            }
        }
    }
}
