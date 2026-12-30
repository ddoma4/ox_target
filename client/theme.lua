local utils = require 'client.utils'

local theme = {}

---The player's theme, read straight from where ox_lib saves it, so that both interfaces look the same.
---@return table
local function loadTheme()
    local ok, saved = pcall(json.decode, GetExternalKvpString('ox_lib', 'ox_theme') or '{}')

    return ok and type(saved) == 'table' and saved or {}
end

---@param value table
local function setTheme(value)
    theme = table.clone(value)
    theme.accent = theme.accent or GetConvar('ox:primaryColor', 'blue')

    -- Zones have the accent colour as well while they are being looked at.
    local r, g, b = theme.accent:match('^#(%x%x)(%x%x)(%x%x)$')

    if r then
        utils.setHoverColour(tonumber(r, 16), tonumber(g, 16), tonumber(b, 16))
    else
        utils.setHoverColour()
    end
end

setTheme(loadTheme())

-- Sent when the theme is saved, and also while the player is trying one out.
AddEventHandler('ox_lib:themeChanged', function(value)
    setTheme(value)
    SendNuiMessage(json.encode({ event = 'setTheme', theme = theme }))
end)

return {
    get = function() return theme end
}
