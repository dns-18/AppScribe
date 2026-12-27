import React from 'react'
import { Editor } from '@tinymce/tinymce-react'
import { Controller } from 'react-hook-form'

// Self-hosted TinyMCE (GPL) — Midnight Cobalt dark skin, no Tiny Cloud key.
import 'tinymce/tinymce'
import 'tinymce/models/dom/model'
import 'tinymce/themes/silver'
import 'tinymce/icons/default'
import 'tinymce/skins/ui/oxide-dark/skin'
import 'tinymce/skins/content/dark/content'
import 'tinymce/skins/ui/oxide-dark/content'
import 'tinymce/plugins/advlist'
import 'tinymce/plugins/anchor'
import 'tinymce/plugins/autolink'
import 'tinymce/plugins/charmap'
import 'tinymce/plugins/code'
import 'tinymce/plugins/fullscreen'
import 'tinymce/plugins/help'
import 'tinymce/plugins/image'
import 'tinymce/plugins/insertdatetime'
import 'tinymce/plugins/link'
import 'tinymce/plugins/lists'
import 'tinymce/plugins/media'
import 'tinymce/plugins/preview'
import 'tinymce/plugins/searchreplace'
import 'tinymce/plugins/table'
import 'tinymce/plugins/visualblocks'
import 'tinymce/plugins/wordcount'
import 'tinymce/plugins/help/js/i18n/keynav/en'

export default function RTE({ name, control, label, defaultValue = '' }) {
  return (
    <div className="w-full">
      {label && (
        <div className="mb-2.5 flex items-center justify-between pl-1">
          <label className="text-sm font-medium text-ink">{label}</label>
          <span className="mono-label hidden sm:inline">Rich text · TinyMCE</span>
        </div>
      )}
      <Controller
        name={name || 'content'}
        control={control}
        render={({ field: { onChange, value } }) => (
          <Editor
            licenseKey="gpl"
            initialValue={defaultValue}
            value={value}
            init={{
              height: 560,
              menubar: true,
              skin: 'oxide-dark',
              content_css: 'dark',
              plugins: [
                'advlist', 'autolink', 'lists', 'link', 'image', 'charmap',
                'preview', 'anchor', 'searchreplace', 'visualblocks', 'code',
                'fullscreen', 'insertdatetime', 'media', 'table', 'help', 'wordcount',
              ],
              toolbar:
                'undo redo | blocks | bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | link image media table | removeformat | code preview fullscreen | help',
              content_style: [
                'body { font-family: Geist, Inter, Arial, sans-serif; font-size: 16px; line-height: 1.8; color: #E6EAF2; background: #12151C; padding: 20px 24px; }',
                'h1,h2,h3,h4 { color: #F5F7FA; letter-spacing: -0.02em; line-height: 1.25; }',
                'a { color: #6EA8FF; }',
                'code { font-family: "Geist Mono", monospace; background: #101C35; border: 1px solid rgba(37,99,235,0.35); border-radius: 6px; padding: 1px 6px; color: #BCD3FF; }',
                'blockquote { border-left: 3px solid #2563EB; padding-left: 16px; color: #929BAA; font-style: italic; }',
                '::selection { background: rgba(37,99,235,0.45); }',
              ].join(' '),
            }}
            onEditorChange={onChange}
          />
        )}
      />
    </div>
  )
}
